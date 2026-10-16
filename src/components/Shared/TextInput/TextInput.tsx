import type { InputHTMLAttributes } from "react";
import "./TextInput.css";

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
};

export default function TextInput({
  label,
  id,
  ...props
}: TextInputProps) {
  
  return (
    <div className="text-input">

      {label && (
        <label htmlFor={id} className="text-input-label">
          {label}
        </label>
      )}

      <input
        id={id}
        className="text-input-field"
        {...props}
      />

      

    </div>
  );
}