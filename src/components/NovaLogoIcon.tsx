import { useState } from 'react';
import { TgFireworks } from './TgFireworks';

interface NovaLogoIconProps {
  size?: number;
  fireworks?: boolean;
  darkBorder?: boolean;
}

/** Classic serif TG monogram emblem with optional New Year fireworks aura */
export function NovaLogoIcon({
  size = 38,
  fireworks = false,
  darkBorder = false,
}: NovaLogoIconProps) {
  const [burstCount, setBurstCount] = useState(0);

  const emblem = (
    <span
      onMouseEnter={fireworks ? () => setBurstCount((c) => c + 1) : undefined}
      className={`relative z-10 inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[10px] bg-[#0E0E10] shadow-[0_8px_20px_-8px_rgba(14,14,16,0.55)] transition-transform duration-300 group-hover:scale-105 ${
        darkBorder ? 'ring-1 ring-white/25' : 'ring-1 ring-black/10'
      }`}
      style={{ width: size, height: size }}
    >
      {/* Classic inner hairline crimson frame */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[3px] rounded-[7px] border border-[#C8102E]/70"
      />
      {/* Subtle top specular reflection */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/12 to-transparent"
      />
      {/* Classic serif TG monogram */}
      <span
        className="relative font-classic font-bold leading-none tracking-[0.04em] text-white"
        style={{ fontSize: Math.round(size * 0.48) }}
      >
        TG
      </span>
      {/* Subtle crimson base accent bar */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-gradient-to-r from-[#9E0B23] via-[#C8102E] to-[#D4AF37]"
      />
    </span>
  );

  if (!fireworks) return emblem;

  return (
    <span className="relative inline-flex shrink-0 items-center justify-center">
      <TgFireworks
        width={Math.round(size * 2.9)}
        height={Math.round(size * 1.9)}
        variant="compact"
        burstSignal={burstCount}
        className="absolute left-1/2 top-1/2 z-0 -translate-x-1/2 -translate-y-1/2"
      />
      {emblem}
    </span>
  );
}

export function CartAddIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M 4 7 C 3.449219 7 3 7.449219 3 8 C 3 8.550781 3.449219 9 4 9 L 6.21875 9 L 8.84375 19.5 C 9.066406 20.390625 9.863281 21 10.78125 21 L 23.25 21 C 24.152344 21 24.917969 20.402344 25.15625 19.53125 L 27.75 10 L 25.65625 10 L 23.25 19 L 10.78125 19 L 8.15625 8.5 C 7.933594 7.609375 7.136719 7 6.21875 7 Z M 22 21 C 20.355469 21 19 22.355469 19 24 C 19 25.644531 20.355469 27 22 27 C 23.644531 27 25 25.644531 25 24 C 25 22.355469 23.644531 21 22 21 Z M 13 21 C 11.355469 21 10 22.355469 10 24 C 10 25.644531 11.355469 27 13 27 C 14.644531 27 16 25.644531 16 24 C 16 22.355469 14.644531 21 13 21 Z M 16 7 L 16 12 L 13 12 L 17 16 L 21 12 L 18 12 L 18 7 Z M 13 23 C 13.5625 23 14 23.4375 14 24 C 14 24.5625 13.5625 25 13 25 C 12.4375 25 12 24.5625 12 24 C 12 23.4375 12.4375 23 13 23 Z M 22 23 C 22.5625 23 23 23.4375 23 24 C 23 24.5625 22.5625 25 22 25 C 21.4375 25 21 24.5625 21 24 C 21 23.4375 21.4375 23 22 23 Z" />
    </svg>
  );
}
