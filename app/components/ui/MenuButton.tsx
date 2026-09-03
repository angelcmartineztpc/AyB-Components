interface MenuButtonProps {
  text: string;
  icon?: React.ReactNode;
  isActive?: boolean;
  onClick?: () => void;
}

export function MenuButton({
  text,
  icon,
  isActive = false,
  onClick,
}: MenuButtonProps) {
  const backgroundColor = isActive
    ? "bg-[#102137]"
    : "bg-transparent hover:bg-neutral-100";
  const textColor = isActive ? "text-white" : "text-[#102137]";
  const iconColor = isActive ? "text-white" : "text-[#102137]";

  return (
    <button
      type="button"
      onClick={onClick}
      // w-31.25 (125px) y rounded-[14px]: Dimensiones exactas de Figma para crear una cuadrícula táctil homogénea
      className={`flex flex-col items-center justify-center gap-2 rounded-[14px] p-3 transition-colors w-31.25 min-w-20 ${backgroundColor} ${textColor}`}
    >
      {icon && (
        <div className={`relative size-5 shrink-0 ${iconColor}`}>{icon}</div>
      )}
      <span className="text-[14px] font-normal leading-5">{text}</span>
    </button>
  );
}
