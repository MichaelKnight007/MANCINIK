import type { InputHTMLAttributes } from "react";

import "./NumberInput.css";

type NumberInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "onChange"
> & {
  label?: string;

  unit?: string;

  error?: string;

  onChange?: (value: string) => void;
};

export default function NumberInput({
  label,
  unit,
  id,
  error,
  onChange,
  ...props
}: NumberInputProps) {
  return (
    <div className="number-input">
      {label && (
        <label
          htmlFor={id}
          className="number-input-label"
        >
          {label}
        </label>
      )}

      <div className="number-input-wrapper">
        <input
          id={id}
          type="number"
          className={`number-input-field ${
            error ? "number-input-error" : ""
          }`}
          onChange={(e) => onChange?.(e.target.value)}
          {...props}
        />

        {unit && (
          <span className="number-input-unit">
            {unit}
          </span>
        )}
      </div>

      {error && (
        <div className="number-input-error-message">
          {error}
        </div>
      )}
    </div>
  );
}