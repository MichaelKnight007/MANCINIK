import "./Select.css";

type SelectOption = {
  value: string;
  label: string;
};

type SelectProps = {
  id?: string;
  label?: string;

  value: string;

  options: SelectOption[];

  onChange?: (value: string) => void;

  disabled?: boolean;
};

export default function Select({
  id,
  label,
  value,
  options,
  onChange,
  disabled = false,
}: SelectProps) {
  return (
    <div className="select">
      {label && (
        <label
          htmlFor={id}
          className="select-label"
        >
          {label}
        </label>
      )}

      <select
        id={id}
        className="select-field"
        value={value}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.value)}
      >
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
          >
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}