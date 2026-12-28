import { MiniLotusCrest } from "@/components/ornaments/HennaOrnament";

/**
 * Dedicated minimal architectural backdrop for the `/about` Hero section.
 * Features diagonal golden-hour colonnade sunlight rays, soft bokeh warmth,
 * a subtle bottom-left curved champagne-gold quarter-arc, and a crisp
 * modern vertical editorial margin rail (replacing the repeating jaali arch).
 */
export function AboutHeroBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
    >
      {/* Subtle warm wall depth along outer edges */}
      <div
        className="absolute inset-y-0 left-0 w-[28%]"
        style={{
          background:
            "linear-gradient(90deg, rgba(224, 204, 176, 0.45) 0%, rgba(242, 227, 205, 0.16) 55%, transparent 100%)",
        }}
      />

      {/* Golden-hour diagonal colonnade light beams, soft shadows & quarter-arc */}
      <svg
        viewBox="0 0 1440 680"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-95"
      >
        <defs>
          <filter id="ah-ray-blur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <filter id="ah-shadow-blur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="18" />
          </filter>
          <linearGradient id="ah-sun-ray" x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#FFF1CC" stopOpacity="0.72" />
            <stop offset="52%" stopColor="#FFE4AC" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFF7EB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="ah-wall-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C4A882" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#D7BF9D" stopOpacity="0.04" />
          </linearGradient>
          <radialGradient id="ah-bokeh" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF2CE" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#E4BE7B" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#C49A55" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Soft diagonal sunlit beams streaming across left ivory plaster wall */}
        <polygon
          points="0,0 380,0 560,310 0,560"
          fill="url(#ah-sun-ray)"
          filter="url(#ah-ray-blur)"
        />
        <polygon
          points="940,0 1440,0 1440,340 1120,440"
          fill="url(#ah-sun-ray)"
          opacity="0.55"
          filter="url(#ah-ray-blur)"
        />

        {/* Subtle blurred architectural shadows */}
        <g filter="url(#ah-shadow-blur)" opacity="0.65">
          <rect
            x="80"
            y="108"
            width="230"
            height="18"
            rx="9"
            transform="rotate(-16 195 117)"
            fill="url(#ah-wall-shadow)"
          />
          <rect
            x="52"
            y="240"
            width="270"
            height="22"
            rx="11"
            transform="rotate(-16 187 251)"
            fill="url(#ah-wall-shadow)"
          />
          <rect
            x="1120"
            y="460"
            width="280"
            height="22"
            rx="11"
            transform="rotate(-16 1260 471)"
            fill="url(#ah-wall-shadow)"
          />
        </g>

        {/* Soft warm golden bokeh orbs */}
        <circle cx="110" cy="200" r="95" fill="url(#ah-bokeh)" />
        <circle cx="1290" cy="180" r="110" fill="url(#ah-bokeh)" opacity="0.55" />

        {/* Graceful minimalist bottom-left champagne-gold architectural quarter-arc */}
        <path
          d="M -20 510 Q 170 510 190 700"
          fill="none"
          stroke="#C49A55"
          strokeWidth="1.25"
          opacity="0.34"
        />
        <path
          d="M -20 538 Q 145 538 164 700"
          fill="none"
          stroke="#C49A55"
          strokeWidth="0.9"
          strokeDasharray="3 7"
          opacity="0.3"
        />
      </svg>

      {/* Modern Minimal Left Vertical Editorial Rail (replaces Jaali arch pattern) */}
      <div className="absolute bottom-10 left-5 top-10 hidden w-7 flex-col items-center gap-4 lg:flex xl:left-8">
        <span className="h-2 w-2 rotate-45 border border-[#C49A55]/85 bg-[#FFF7EB]" />
        <span className="w-[1px] flex-1 bg-gradient-to-b from-[#C49A55]/75 via-[#C49A55]/35 to-[#C49A55]/70" />
        <span className="whitespace-nowrap text-[9.5px] font-semibold uppercase tracking-[0.28em] text-[#8E6624]/85 [writing-mode:vertical-rl] [transform:rotate(180deg)]">
          Kashi Atelier &middot; Varanasi
        </span>
        <MiniLotusCrest className="h-3.5 w-6 shrink-0 text-[#C49A55]/85" />
        <span className="w-[1px] flex-1 bg-gradient-to-b from-[#C49A55]/70 via-[#C49A55]/30 to-transparent" />
      </div>
    </div>
  );
}
