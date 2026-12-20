import { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
};

export const buttonBase =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 font-semibold transition-all duration-200 active:translate-y-1 active:shadow-none";

export const buttonVariants = {
  primary:
    "bg-blush-600 text-white shadow-[0_4px_0_var(--color-blush-700)] hover:bg-blush-700",
  secondary:
    "border-2 border-blush-300 bg-white text-blush-700 shadow-[0_4px_0_var(--color-blush-200)] hover:bg-blush-100",
};

export default function Button({
  children,
  variant = "primary",
  onClick,
}: ButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`${buttonBase} ${buttonVariants[variant]}`}
    >
      {children}
    </button>
  );
}
