/**
 * ViewProductionButton
 * Botón píldora que abre el modal de pasos de producción (ModalRecipe).
 * Combina texto + flecha direccional para comunicar claramente la acción de "avanzar".
 */

import { IconArrowRight } from "@tabler/icons-react";

interface ViewProductionButtonProps {
  text?: string;
  onClick: () => void;
}

export function ViewProductionButton({
  text = "Ver producción",
  onClick,
}: ViewProductionButtonProps) {
  const baseStyles =
    "flex items-center gap-[6px] px-[14px] py-[7px] rounded-full bg-[#f4f3f3] hover:bg-[#e8e7e7] transition-colors";

  return (
    <button type="button" onClick={onClick} className={baseStyles}>
      <span className="text-[13px] font-semibold text-[#0a0a0a]">
        {text}
      </span>
      <IconArrowRight size={16} className="text-[#102137]" strokeWidth={1.5} />
    </button>
  );
}
