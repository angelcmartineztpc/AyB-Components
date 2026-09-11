"use client";

interface PinMakeProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function PinMaker({ label, active = false, onClick }: PinMakeProps) {
  const pillStyles = active
    ? "outline-4 outline-offset-[-4px] ring-2 ring-[#B88F69]/40"
    : "outline-[3px] outline-offset-[-3px]";

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="group inline-flex flex-col items-center"
    >
      <span
        className={`h-7 px-3 bg-white rounded-full outline outline-[#B88F69] flex items-center justify-center whitespace-nowrap transition-shadow group-hover:shadow-md ${pillStyles}`}
      >
        <span className="text-xs font-medium text-neutral-900">{label}</span>
      </span>
      <svg width="16" height="12" viewBox="0 0 16 12" className="-mt-px">
        <path d="M0 0H16L8 12L0 0Z" fill="B88F69" />
      </svg>
    </button>
  );
}
