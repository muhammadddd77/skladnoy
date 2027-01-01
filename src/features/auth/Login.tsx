"use client";

import { useState } from "react";
import { UserIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { отправить } from "../../shared/api/send";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import PasswordInput from "../../shared/ui/PasswordInput";
import type { User } from "../../shared/api/types";
import { войти } from "./actions";
import Flight from "./Flight";
import LoginSuccess from "./LoginSuccess";
import { loginSchema } from "./schema";
import type { LoginData } from "./schema";

const empty = { login: "", password: "" };

function FlyingLetters({ text }: { text: string }) {
  const letters = text.split("");

  return (
    <span className="letters" aria-hidden="true">
      {letters.map((letter, index) => <span key={index}>{letter}</span>)}
    </span>
  );
}

export default function Login() {
  const router = useRouter();
  const [letters, setLetters] = useState(empty);
  const [user, setUser] = useState<User | null>(null);
  const { register, handleSubmit, reset, setError, setFocus, formState: { errors, isSubmitting } } = useForm({ resolver: zodResolver(loginSchema), defaultValues: empty });

  function разбросатьБуквы(form: LoginData) {
    const dots = "•".repeat(form.password.length);

    setLetters({ login: form.login.slice(0, 40), password: dots.slice(0, 40) });
    setFocus("login");
    reset();
  }

  async function отправитьФорму(form: LoginData) {
    setLetters(empty);
    const { data, error, code } = await отправить(войти(form));

    if (code === "INVALID_CREDENTIALS") разбросатьБуквы(form);
    if (!data) return setError("root", { message: error });

    setUser(data);
  }

  function открытьСтраницу() {
    router.replace(user?.role === "CASHIER" ? "/pos" : "/");
  }

  let title = "Вход";
  let passwordLabel = "Пароль";
  let buttonText = "Войти";

  if (isSubmitting) buttonText = "Входим...";

  if (user) {
    title = "Вы вошли";
    passwordLabel = "Пароль верный";
    buttonText = "Готово";
  }

  return (
    <>
      <form onSubmit={handleSubmit(отправитьФорму)} noValidate inert={user !== null} className={user ? "auth-form done" : "auth-form"}>
        <h1 className="title">{title}</h1>
        <p className="auth-hint">{user ? user.name : "Для владельца и кассиров магазинов"}</p>

        <div className="relative">
          <Input label="Логин" icon={<UserIcon />} autoComplete="username" placeholder=" " error={errors.login?.message} {...register("login")} />
          <FlyingLetters text={letters.login} />
        </div>
        <div className="relative password">
          <PasswordInput label={passwordLabel} autoComplete="current-password" placeholder=" " error={errors.password?.message} {...register("password")} />
          <FlyingLetters text={letters.password} />
          {user && <LoginSuccess />}
        </div>

        <p role="alert" className="-mt-6 min-h-6 text-sm text-error">{!errors.password && errors.root?.message}</p>
        <Button disabled={isSubmitting || user !== null} className="mt-2">{buttonText}</Button>
      </form>

      <Flight user={user} onEnd={открытьСтраницу} />
    </>
  );
}
