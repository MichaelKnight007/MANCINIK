import type { InputHTMLAttributes } from "react";

import "./NumberInput.css";

type NumberInputProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "onChange"
> & {
  label?: string;

  unit?: string;

  value?: string;

  onChange?: (value: string) => void;
};

export default function NumberInput({
  label,
  unit,
  id,
  value = "",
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
          className="number-input-field"
          value={value}
          onChange={(e) => onChange?.(e.target.value)}
          {...props}
        />

        {unit && (
          <span className="number-input-unit">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}