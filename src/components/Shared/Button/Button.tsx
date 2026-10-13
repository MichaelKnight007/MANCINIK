import "./Button.css";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  fullWidth?: boolean;
};

export default function Button({
  children,
  fullWidth = true,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`app-button ${fullWidth ? "full-width" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}