import { useState } from "react";
import axios from "axios";
import { LockSimpleIcon, UserIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { Link, Navigate } from "react-router";
import { getErrorText } from "../../shared/lib/errors";
import { saveTokens, useUserStore } from "../../shared/lib/userStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import { login } from "./api";
import type { LoginData } from "./api";
import FlyingLetters from "./FlyingLetters";
import { loginSchema } from "./schema";

const empty = { login: "", password: "" };

export default function Login() {
  const { user, setUser } = useUserStore();
  const [letters, setLetters] = useState(empty);
  const { register, handleSubmit, reset, setFocus, formState: { errors } } = useForm({ resolver: zodResolver(loginSchema), defaultValues: empty });

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: (data) => {
      saveTokens(data);
      setUser(data.user);
    },
    onError: (error, data) => {
      if (axios.isAxiosError(error) && error.response?.status === 401) throwLetters(data);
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

  if (user?.role === "ADMIN") return <Navigate to="/" replace />;
  if (user?.role === "CASHIER") return <Navigate to="/pos" replace />;

  return (
    <form onSubmit={handleSubmit(sendForm)} noValidate className="auth-form">
      <p className="text-gray">Склад и продажи</p>
      <h1 className="title mt-1 mb-6">Вход</h1>

      <div className="relative">
        <Input label="Логин" icon={<UserIcon />} autoComplete="username" error={errors.login?.message} {...register("login")} />
        <FlyingLetters text={letters.login} />
      </div>
      <div className="relative">
        <Input label="Пароль" icon={<LockSimpleIcon />} type="password" autoComplete="current-password" error={errors.password?.message} {...register("password")} />
        <FlyingLetters text={letters.password} />
      </div>

      <p role="alert" className="min-h-6 text-error">{mutation.isError && getErrorText(mutation.error)}</p>
      <Button disabled={mutation.isPending} className="mt-3">{mutation.isPending ? "Входим..." : "Войти"}</Button>
      <p className="mt-auto text-gray">Нет аккаунта? <Link to="/register" className="link">Регистрация</Link></p>
    </form>
  );
}
