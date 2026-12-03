import clsx from "clsx";
import type { ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

interface SplitButtonProps {
  children: ReactNode;
  icon: IconName;
  variant?: "success" | "danger";
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
}

export function SplitButton({
  children,
  icon,
  variant = "success",
  type = "button",
  disabled = false,
  className,
  onClick,
}: SplitButtonProps) {
  return (
    <button
      type={type}
      className={clsx(
        "btn",
        "btn--split",
        variant === "success" ? "btn--success" : "btn--danger",
        className,
      )}
      disabled={disabled}
      onClick={onClick}
    >
      <span className="btn__label">{children}</span>
      <span className="btn__icon" aria-hidden="true">
        <Icon name={icon} size={18} />
      </span>
    </button>
  );
}
