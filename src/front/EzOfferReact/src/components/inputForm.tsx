import React from "react";

type InputFieldProps = {
  label: string;
  name: string;
  type?: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  mask?: string;
  size?: number;
  min?: number;
};

export default function inputform({
  label,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required,
  mask,
  size,
  min
}: InputFieldProps) {
  return (
    <div className="d-flex flex-column mb-3">
      <label className="fs-5 text" htmlFor={name}>{label}</label>
      <input
      className="border secondary rounded fs-5 text text-secondary"
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={placeholder}
        maxLength={size}
        minLength={min}
        pattern={mask}
      />
    </div>
  );
}
