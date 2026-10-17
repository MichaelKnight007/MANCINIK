import type { InputHTMLAttributes } from "react";

import "./TextInput.css";

type TextInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange"
> & {
  label?: string;

  value?: string;

  onChange?: (value: string) => void;
};

export default function TextInput({
  label,
  id,
  value = "",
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
        className="text-input-field"
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        {...props}
      />
    </div>
  );
}