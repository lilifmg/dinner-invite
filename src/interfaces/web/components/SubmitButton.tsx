import type { ButtonHTMLAttributes, ReactNode } from "react";

type SubmitButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  isLoading?: boolean;
};

export default function SubmitButton({
  children,
  isLoading = false,
  className = "",
  disabled,
  ...props
}: SubmitButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={`cursor-pointer inline-flex items-center justify-center rounded-full bg-pink-500 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:bg-pink-600 hover:shadow-xl active:scale-95 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {isLoading ? "A enviar..." : children}
    </button>
  );
}