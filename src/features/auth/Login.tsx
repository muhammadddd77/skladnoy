"use client";

import { useState } from "react";
import { LockSimpleIcon, UserIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { getErrorText } from "../../shared/lib/errors";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import { login } from "./actions";
import type { LoginData } from "./actions";
import FlyingLetters from "./FlyingLetters";
import LoginSuccess from "./LoginSuccess";
import { loginSchema } from "./schema";

const empty = { login: "", password: "" };

export default function Login() {
  const router = useRouter();
  const [letters, setLetters] = useState(empty);
  const [isAdmin, setIsAdmin] = useState(false);
  const { register, handleSubmit, reset, setFocus, formState: { errors } } = useForm({ resolver: zodResolver(loginSchema), defaultValues: empty });

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: ({ data: user, status }, form) => {
      if (status === 401) throwLetters(form);
      if (user?.role === "ADMIN") setIsAdmin(true);
      if (user?.role === "CASHIER") router.replace("/pos");
    },
  });

  function throwLetters(data: LoginData) {
    setLetters({ login: data.login.slice(0, 40), password: "•".repeat(data.password.length).slice(0, 40) });
    setFocus("login");
    reset();
  }

  function sendForm(data: LoginData) {
    setLetters(empty);
    mutation.mutate(data);
  }

  let title = "Вход";
  let passwordLabel = "Пароль";
  let buttonText = "Войти";
  let errorText = "";

  if (mutation.isPending) buttonText = "Входим...";

  if (isAdmin) {
    title = "Вы вошли";
    passwordLabel = "Пароль верный";
    buttonText = "Готово";
  }

  if (mutation.data?.error) errorText = mutation.data.error;
  if (mutation.isError) errorText = getErrorText(mutation.error);

  return (
    <form onSubmit={handleSubmit(sendForm)} noValidate inert={isAdmin} className={isAdmin ? "auth-form done" : "auth-form"}>
      <h1 className="title mb-5">{title}</h1>

      <div className="relative">
        <Input label="Логин" icon={<UserIcon />} autoComplete="username" error={errors.login?.message} {...register("login")} />
        <FlyingLetters text={letters.login} />
      </div>
      <div className="relative password">
        <Input label={passwordLabel} icon={<LockSimpleIcon />} type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
        <FlyingLetters text={letters.password} />
        {isAdmin && <LoginSuccess onEnd={() => router.replace("/")} />}
      </div>

      <p role="alert" className="-mt-6 min-h-6 text-sm text-error">{!errors.password && errorText}</p>
      <Button disabled={mutation.isPending || isAdmin} className="mt-2">{buttonText}</Button>
    </form>
  );
}
