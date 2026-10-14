import type { InputHTMLAttributes } from "react";

import "./NumberInput.css";

type NumberInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  unit?: string;
};

export default function NumberInput({
  label,
  unit,
  id,
  ...props
}: NumberInputProps) {
  return (
    <div className="number-input">

      {label && (
        <label htmlFor={id} className="number-input-label">
          {label}
        </label>
      )}

      <div className="number-input-wrapper">

        <input
          id={id}
          type="number"
          className="number-input-field"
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