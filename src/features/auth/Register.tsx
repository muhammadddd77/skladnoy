import { useState } from "react";
import { IdentificationCardIcon, LockSimpleIcon, UserIcon } from "@phosphor-icons/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link, Navigate } from "react-router";
import { useUserStore } from "../../shared/lib/userStore";
import Button from "../../shared/ui/Button";
import Input from "../../shared/ui/Input";
import { registerSchema } from "./schema";

export default function Register() {
  const user = useUserStore((state) => state.user);
  const [message, setMessage] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(registerSchema) });

  function sendForm() {
    setMessage("Сервер пока не принимает регистрацию. Попросите админа создать вам логин.");
  }

  if (user?.role === "ADMIN") return <Navigate to="/" replace />;
  if (user?.role === "CASHIER") return <Navigate to="/pos" replace />;

  return (
    <form onSubmit={handleSubmit(sendForm)} noValidate className="auth-form">
      <p className="text-gray">Склад и продажи</p>
      <h1 className="title mt-1 mb-6">Регистрация</h1>

      <Input label="Имя" icon={<IdentificationCardIcon />} autoComplete="name" error={errors.name?.message} {...register("name")} />
      <Input label="Логин" icon={<UserIcon />} autoComplete="username" error={errors.login?.message} {...register("login")} />
      <Input label="Пароль" icon={<LockSimpleIcon />} type="password" autoComplete="new-password" error={errors.password?.message} {...register("password")} />
      <Input label="Повторите пароль" icon={<LockSimpleIcon />} type="password" autoComplete="new-password" error={errors.confirmPassword?.message} {...register("confirmPassword")} />

      <p role="alert" className="min-h-12 text-error">{message}</p>
      <Button className="mt-2">Создать аккаунт</Button>
      <p className="mt-auto text-gray">Уже есть аккаунт? <Link to="/login" className="link">Войти</Link></p>
    </form>
  );
}
