import { Zap } from 'lucide-react';

interface GetStartedBannerButtonProps {
  onClick: () => void;
  label?: string;
}

export function GetStartedBannerButton({
  onClick,
  label = 'GET STARTED',
}: GetStartedBannerButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="skillora-layered-cta group relative inline-flex items-center justify-center gap-2.5 h-[52px] px-7 rounded-lg border-2 border-[#0C0B09] bg-[#F5B82E] hover:bg-[#FACC15] text-[#0C0B09] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#D99B0E] dark:focus-visible:ring-[#F5B82E] dark:focus-visible:ring-offset-[#0C0B09]"
    >
      <Zap
        className="h-4 w-4 text-[#0C0B09] fill-[#0C0B09]/15 transition-transform duration-200 group-hover:-rotate-12 shrink-0"
        strokeWidth={2.3}
        aria-hidden="true"
      />

      <span className="relative inline-flex flex-col items-center">
        <span className="font-display text-sm font-extrabold tracking-[0.06em] leading-none text-[#0C0B09]">
          {label}
        </span>
        {/* Decorative architectural underline */}
        <svg
          className="mt-1 w-full h-[5px] overflow-visible"
          viewBox="0 0 112 6"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M 1 4.2 Q 56 0.6 111 3.8"
            stroke="#0C0B09"
            strokeWidth="2"
            strokeLinecap="round"
            className="transition-all duration-200 group-hover:stroke-[2.4]"
          />
        </svg>
      </span>
    </button>
  );
}
