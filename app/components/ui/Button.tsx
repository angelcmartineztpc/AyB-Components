import { Icon } from "@tabler/icons-react";

interface ButtonProps {
  text: string;
  onClick?: () => void;
  variant?: "ghost" | "primary";
  startIcon?: Icon;
  disabled?: boolean;
}

export function Button({
  text,
  onClick,
  variant = "primary",
  startIcon: StartIcon,
  disabled = false,
}: ButtonProps) {
  const variantStyles = {
    ghost: "px-6 py-3 text-zinc-600 font-medium hover:bg-neutral-100",
    primary:
      "min-w-20 w-32 p-3 bg-[#102137] text-white font-normal leading-5 hover:bg-[#1a3550]",
  };

  const baseStyles =
    "flex items-center justify-center gap-1 rounded-[10px] text-sm transition-colors";
  const disabledStyles = disabled
    ? "opacity-50 cursor-not-allowed pointer-events-none"
    : "";

  const finalStyles = `${baseStyles} ${variantStyles[variant]} ${disabledStyles}`;

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={finalStyles}
    >
      {StartIcon && <StartIcon size={16} />}
      {text}
    </button>
  );
}
