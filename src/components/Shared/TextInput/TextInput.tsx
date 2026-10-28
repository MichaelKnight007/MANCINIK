import type { InputHTMLAttributes } from "react";

import "./TextInput.css";

type TextInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> & {
  label?: string;

  error?: string;

  onChange?: (value: string) => void;
};

export default function TextInput({
  label,
  id,
  error,
  onChange,
  ...props
}: TextInputProps) {
  return (
    <div className="text-input">
      {label && (
        <label
          htmlFor={id}
          className="text-input-label"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        className={`text-input-field ${
          error ? "text-input-error" : ""
        }`}
        onChange={(e) => onChange?.(e.target.value)}
        {...props}
      />

      {error && (
        <div className="text-input-error-message">
          {error}
        </div>
      )}
    </div>
  );
}