import type { ButtonHTMLAttributes } from "react";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
  size?: "md" | "lg";
};

const variantStyles = {
  primary:
    "bg-brand-red font-semibold text-white hover:bg-red-600",
  secondary:
    "border border-zinc-700 font-medium text-zinc-300 hover:border-zinc-500 hover:text-white",
} as const;

const sizeStyles = {
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3",
} as const;

export default function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center rounded-sm transition ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
