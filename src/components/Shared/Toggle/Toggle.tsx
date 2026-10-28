import "./Toggle.css";

type ToggleProps = {
  id?: string;
  label?: string;

  checked: boolean;

  onChange?: (checked: boolean) => void;

  disabled?: boolean;
};

export default function Toggle({
  id,
  label,
  checked,
  onChange,
  disabled = false,
}: ToggleProps) {
  return (
    <label className="toggle">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
      />

      <span className="toggle-slider" />

      {label && (
        <span className="toggle-label">
          {label}
        </span>
      )}
    </label>
  );
}