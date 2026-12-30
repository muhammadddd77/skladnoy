import { useState } from "react";
import type { ComponentProps } from "react";
import { EyeIcon, EyeSlashIcon, LockSimpleIcon } from "@phosphor-icons/react";
import Input from "./Input";

export default function PasswordInput(props: ComponentProps<typeof Input>) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="password-field">
      <Input icon={<LockSimpleIcon />} type={isVisible ? "text" : "password"} {...props} />
      <button type="button" onClick={() => setIsVisible(!isVisible)} aria-label={isVisible ? "Скрыть пароль" : "Показать пароль"} className="eye">
        {isVisible ? <EyeSlashIcon /> : <EyeIcon />}
      </button>
    </div>
  );
}
