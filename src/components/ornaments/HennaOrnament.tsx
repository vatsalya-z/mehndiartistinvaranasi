import { cn } from "@/lib/cn";

interface OrnamentProps {
  className?: string;
}

/**
 * Bespoke Kashi Bridal Mehndi brand emblem — an open bridal mehndi hand with
 * filled henna fingertip caps, central 8-petal lotus palm mandala, wrist bangle
 * cuff, and a delicate mehndi cone framed inside a deep burgundy & champagne-gold
 * Mughal ogee arch medallion. Original hand-authored vector artwork.
 */
export function LotusLogoMark({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id="kashi-logo-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F6DF9F" />
          <stop offset="50%" stopColor="#C99A45" />
          <stop offset="100%" stopColor="#8E6624" />
        </linearGradient>
        <radialGradient id="kashi-logo-burgundy" cx="50%" cy="38%" r="65%">
          <stop offset="0%" stopColor="#6E1226" />
          <stop offset="60%" stopColor="#4A0716" />
          <stop offset="100%" stopColor="#2E040D" />
        </radialGradient>
      </defs>

      {/* Top crown finial bead */}
      <circle cx="32" cy="2.9" r="1.6" fill="url(#kashi-logo-gold)" />

      {/* Outer Kashi Mughal ogee arch medallion */}
      <path
        d="M32 5.4 C35.5 11.2 41 14 47 15.8 C53.2 17.6 56.5 23.8 56.5 31.8 V45.8 C56.5 53.6 46.2 59.2 32 60.4 C17.8 59.2 7.5 53.6 7.5 45.8 V31.8 C7.5 23.8 10.8 17.6 17 15.8 C23 14 28.5 11.2 32 5.4 Z"
        fill="url(#kashi-logo-burgundy)"
        stroke="url(#kashi-logo-gold)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />

      {/* Inset parallel delicate gold hairline */}
      <path
        d="M32 9 C35 13.8 39.8 16.2 45.2 17.9 C50.4 19.5 53.2 24.7 53.2 31.8 V45.2 C53.2 51.3 44.5 56 32 57.1 C19.5 56 10.8 51.3 10.8 45.2 V31.8 C10.8 24.7 13.6 19.5 18.8 17.9 C24.2 16.2 29 13.8 32 9 Z"
        stroke="#E5C78E"
        strokeWidth="0.75"
        strokeLinejoin="round"
        opacity="0.72"
      />

      {/* Open Bridal Mehndi Hand silhouette (centered gracefully inside arch) */}
      <path
        d="M23.6 48.2 C22.9 44.6 21.1 41.2 17.2 36.2 C15.8 34.4 16.1 32.1 17.8 31.4 C19.2 30.8 20.8 31.8 22.1 34.2 L23.5 36.4 L22.2 23.4 C22 21.5 23.2 20.2 24.6 20.2 C26 20.2 26.9 21.4 27.1 23.2 L28.1 31.5 L28.5 18.8 C28.6 16.9 29.8 15.8 31.1 15.8 C32.5 15.8 33.6 16.9 33.6 18.8 L33.7 31.4 L35.2 21.2 C35.5 19.4 36.8 18.6 38.1 18.8 C39.4 19 40.2 20.3 39.9 22.1 L38 33.8 L41.2 26.8 C41.9 25.3 43.3 24.8 44.4 25.4 C45.5 26 45.8 27.4 45 29.1 C42.4 34.7 41.1 39.5 39.7 43.5 C38.8 45.9 37.9 47.4 37.2 48.2 Z"
        fill="#C49A55"
        fillOpacity="0.16"
        stroke="#F6DF9F"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Filled gold henna fingertip caps for instant bridal mehndi recognition */}
      <path d="M16.5 34.1 C15.8 32.7 16.4 31.5 17.8 31.4 C19 31.3 19.9 32.2 20.2 33.1 L17.9 34.8 Z" fill="#F6DF9F" />
      <path d="M22.2 23.5 C22.1 21.5 23.2 20.2 24.6 20.2 C26 20.2 26.9 21.3 27.1 23.1 L22.2 23.5 Z" fill="#F6DF9F" />
      <path d="M28.5 19 C28.6 17 29.8 15.8 31.1 15.8 C32.5 15.8 33.5 16.9 33.6 18.9 L28.5 19 Z" fill="#F6DF9F" />
      <path d="M35.1 21.5 C35.5 19.5 36.8 18.6 38.1 18.8 C39.3 19 40.1 20.2 39.9 22 L35.1 21.5 Z" fill="#F6DF9F" />
      <path d="M41.2 27.1 C41.9 25.4 43.2 24.8 44.4 25.4 C45.4 25.9 45.7 27.2 45 28.8 L41.2 27.1 Z" fill="#F6DF9F" />

      {/* Central 8-petal palm lotus mandala */}
      <g transform="translate(31.2 39.2)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <path
            key={deg}
            transform={`rotate(${deg})`}
            d="M0 -1.6 C1.4 -3.1 1.3 -4.9 0 -5.9 C-1.3 -4.9 -1.4 -3.1 0 -1.6 Z"
            fill="#F6DF9F"
            fillOpacity="0.88"
          />
        ))}
        <circle r="2.2" fill="#4A0716" stroke="#F6DF9F" strokeWidth="0.9" />
        <circle r="0.85" fill="#F6DF9F" />
      </g>

      {/* Bridal wrist bangle cuff with 3 pearl dots */}
      <path
        d="M22.8 48.2 H38.2 M23.3 50.6 H37.7 M24.2 52.8 H36.8"
        stroke="url(#kashi-logo-gold)"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <circle cx="27.3" cy="51.7" r="0.7" fill="#F6DF9F" />
      <circle cx="30.5" cy="51.7" r="0.7" fill="#F6DF9F" />
      <circle cx="33.7" cy="51.7" r="0.7" fill="#F6DF9F" />

      {/* Subtle tapered mehndi cone accent at lower-right side */}
      <g transform="translate(46.2 42.6) rotate(32)">
        <path
          d="M0 -6.4 L2.6 5.4 C1.5 6.2 -1.5 6.2 -2.6 5.4 Z"
          fill="#C99A45"
          fillOpacity="0.32"
          stroke="#F6DF9F"
          strokeWidth="1.05"
          strokeLinejoin="round"
        />
        <path d="M-1.5 1.8 H1.5 M-1.9 3.9 H1.9" stroke="#F6DF9F" strokeWidth="0.65" />
        <circle cx="0" cy="-8.2" r="0.95" fill="#F6DF9F" />
      </g>
    </svg>
  );
}

/** Delicate mini gold lotus crest used on dividers and arched service card crests. */
export function MiniLotusCrest({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 36 22"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <path
        d="M18 2C21 7 21 13 18 17C15 13 15 7 18 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M10 7C14 9 16 13 17 18C12 17 9 13 10 7Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M26 7C22 9 20 13 19 18C24 17 27 13 26 7Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M3 14C9 13 13 15 16 19C10 20 5 18 3 14Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M33 14C27 13 23 15 20 19C26 20 31 18 33 14Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Original decorative circular henna mandala ornament. */
export function MandalaMedallion({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <circle cx="120" cy="120" r="110" stroke="currentColor" strokeWidth="1" strokeDasharray="3 6" opacity="0.55" />
      <circle cx="120" cy="120" r="92" stroke="currentColor" strokeWidth="1.3" opacity="0.7" />
      <circle cx="120" cy="120" r="68" stroke="currentColor" strokeWidth="1" opacity="0.6" />
      <circle cx="120" cy="120" r="42" stroke="currentColor" strokeWidth="1.2" opacity="0.72" />
      <circle cx="120" cy="120" r="16" stroke="currentColor" strokeWidth="1.2" opacity="0.8" />
      <circle cx="120" cy="120" r="5" fill="currentColor" opacity="0.65" />
      {Array.from({ length: 12 }).map((_, idx) => (
        <g key={idx} transform={`rotate(${idx * 30} 120 120)`}>
          <path
            d="M120 26C131 44 131 58 120 72C109 58 109 44 120 26Z"
            stroke="currentColor"
            strokeWidth="1.1"
            opacity="0.75"
          />
          <circle cx="120" cy="18" r="2.2" fill="currentColor" opacity="0.65" />
        </g>
      ))}
    </svg>
  );
}

export function LotusDivider({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 320 28"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <line x1="0" y1="14" x2="128" y2="14" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
      <line x1="192" y1="14" x2="320" y2="14" stroke="currentColor" strokeWidth="1.1" opacity="0.65" />
      <path d="M160 4C166 9 166 17 160 22C154 17 154 9 160 4Z" stroke="currentColor" strokeWidth="1.4" />
      <path d="M144 14C148 9 153 9 156 14C153 19 148 19 144 14Z" stroke="currentColor" strokeWidth="1.1" opacity="0.8" />
      <path d="M176 14C172 9 167 9 164 14C167 19 172 19 176 14Z" stroke="currentColor" strokeWidth="1.1" opacity="0.8" />
      <circle cx="134" cy="14" r="1.8" fill="currentColor" opacity="0.75" />
      <circle cx="186" cy="14" r="1.8" fill="currentColor" opacity="0.75" />
    </svg>
  );
}

interface FiligreeCornerProps extends OrnamentProps {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

const CORNER_ROTATIONS: Record<FiligreeCornerProps["position"], string> = {
  "top-left": "rotate-0",
  "top-right": "rotate-90",
  "bottom-right": "rotate-180",
  "bottom-left": "-rotate-90",
};

export function FiligreeCorner({ position, className }: FiligreeCornerProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", CORNER_ROTATIONS[position], className)}
    >
      <path d="M2 34V8C2 4.7 4.7 2 8 2H34" stroke="currentColor" strokeWidth="1.3" opacity="0.85" />
      <path d="M8 22V10C8 8.9 8.9 8 10 8H22" stroke="currentColor" strokeWidth="0.9" opacity="0.6" />
      <circle cx="8" cy="8" r="1.8" fill="currentColor" opacity="0.85" />
    </svg>
  );
}

/**
 * Sweeping deep maroon & champagne gold curved corner flourish matching the
 * architectural frame edges of the approved reference screenshot.
 */
export function CornerRibbonOrnament({
  corner,
  className,
}: {
  corner: "top-left" | "top-right" | "bottom-right";
  className?: string;
}) {
  const transform =
    corner === "top-right"
      ? "scale(-1, 1)"
      : corner === "bottom-right"
        ? "scale(-1, -1)"
        : undefined;

  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      style={transform ? { transform } : undefined}
    >
      <defs>
        <linearGradient id={`ribbon-maroon-${corner}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3F0B17" />
          <stop offset="60%" stopColor="#651421" />
          <stop offset="100%" stopColor="#4A0D19" />
        </linearGradient>
      </defs>
      <path
        d="M0 0H210C125 18 68 62 34 148L0 180V0Z"
        fill={`url(#ribbon-maroon-${corner})`}
      />
      <path
        d="M210 0C125 18 68 62 34 148"
        stroke="#E5C78E"
        strokeWidth="2.4"
        fill="none"
      />
      <path
        d="M178 0C102 22 52 62 20 132"
        stroke="#C49A55"
        strokeWidth="1.2"
        strokeDasharray="4 4"
        fill="none"
        opacity="0.7"
      />
    </svg>
  );
}

/** Original glowing Indian brass diya oil lamp accent for the Varanasi section. */
export function DiyaLampOrnament({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <defs>
        <radialGradient id="diya-halo" cx="50%" cy="32%" r="48%">
          <stop offset="0%" stopColor="#FFE89C" stopOpacity="0.82" />
          <stop offset="50%" stopColor="#E5A23A" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#C49A55" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="diya-bowl" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C98A3E" />
          <stop offset="48%" stopColor="#8A3F1A" />
          <stop offset="100%" stopColor="#4F180A" />
        </linearGradient>
        <linearGradient id="diya-flame" x1="50%" y1="0%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFDF0" />
          <stop offset="50%" stopColor="#FFD25A" />
          <stop offset="100%" stopColor="#E66E1B" />
        </linearGradient>
      </defs>
      <circle cx="60" cy="34" r="34" fill="url(#diya-halo)" />
      {/* Flickering flame */}
      <g className="animate-diya-flicker">
        <path
          d="M60 12C66 24 68 33 60 40C52 33 54 24 60 12Z"
          fill="url(#diya-flame)"
        />
        <path
          d="M60 22C63 29 63 34 60 38C57 34 57 29 60 22Z"
          fill="#FFFDF5"
          opacity="0.9"
        />
      </g>
      {/* Lamp shadow */}
      <ellipse cx="60" cy="78" rx="40" ry="7" fill="#29060E" opacity="0.45" />
      {/* Clay/brass diya bowl */}
      <path
        d="M20 56C24 72 39 78 60 78C81 78 96 72 100 56C88 61 74 63 60 63C46 63 32 61 20 56Z"
        fill="url(#diya-bowl)"
        stroke="#E5C78E"
        strokeWidth="1.2"
      />
      <ellipse cx="60" cy="56" rx="40" ry="8" fill="#5A1C0B" stroke="#E5C78E" strokeWidth="1.3" />
      <ellipse cx="60" cy="56" rx="30" ry="5" fill="#A05220" opacity="0.7" />
      <path d="M56 54C58 46 60 42 60 39" stroke="#2D150A" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

/** Organic shaded crimson rose petal vector art (3 silhouettes). */
export function RosePetalSvg({
  variant = 0,
  className,
}: {
  variant?: 0 | 1 | 2;
  className?: string;
}) {
  const paths = [
    "M24 4C36 6 44 18 39 30C35 40 20 42 11 33C4 25 6 12 16 7C19 5 22 4 24 4Z",
    "M8 24C10 10 24 2 35 9C44 15 41 31 30 37C19 42 7 35 8 24Z",
    "M18 4C30 2 41 12 38 25C36 36 22 43 13 35C4 27 7 12 18 4Z",
  ];
  const gid = `petal-grad-${variant}`;
  return (
    <svg
      viewBox="0 0 46 44"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none drop-shadow-[0_6px_8px_rgba(63,11,23,0.28)]", className)}
    >
      <defs>
        <radialGradient id={gid} cx="35%" cy="32%" r="72%">
          <stop offset="0%" stopColor="#F0475E" />
          <stop offset="55%" stopColor="#A9122A" />
          <stop offset="100%" stopColor="#5C0818" />
        </radialGradient>
      </defs>
      <path d={paths[variant]} fill={`url(#${gid})`} />
      <path
        d="M17 14C22 18 26 24 29 31"
        stroke="#FF8FA0"
        strokeWidth="1"
        strokeLinecap="round"
        opacity="0.32"
      />
    </svg>
  );
}

/** Crisp original WhatsApp phone-in-bubble icon (SVG vector). */
export function WhatsAppIcon({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.79 14.08c-.24.68-1.42 1.3-1.97 1.38-.5.08-1.15.11-1.85-.12-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.84 2.05.91 2.2.07.15.12.33.02.53-.1.2-.15.32-.3.49-.15.18-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.13 1.01 2.09 1.32 2.38 1.47.3.15.47.12.64-.07.18-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.74.82 2.04.97.3.15.49.22.57.35.07.12.07.72-.17 1.4z" />
    </svg>
  );
}

/**
 * Delicate champagne-gold floral henna line-art peeking from the hero's
 * top-left corner, matching the editorial reference margin detail.
 */
export function HeroTopLeftBotanical({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 180 200"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Half lotus/mandala bloom anchored top-left */}
        <circle cx="12" cy="14" r="14" strokeWidth="1.3" opacity="0.85" />
        <circle cx="12" cy="14" r="6" strokeWidth="1.1" opacity="0.7" />
        {[0, 28, 56, 84, 112, 140].map((deg) => (
          <g key={deg} transform={`rotate(${deg} 12 14)`}>
            <path
              d="M12 28C22 40 22 58 12 72C2 58 2 40 12 28Z"
              strokeWidth="1.25"
              opacity="0.82"
            />
            <path d="M12 35V62" strokeWidth="0.85" opacity="0.55" />
            <circle cx="12" cy="79" r="2" fill="currentColor" stroke="none" opacity="0.65" />
          </g>
        ))}
        {/* Trailing delicate leafy vine */}
        <path
          d="M22 76C34 94 42 118 32 148C26 164 14 176 2 184"
          strokeWidth="1.15"
          opacity="0.75"
        />
        <path
          d="M34 106C54 98 68 104 74 118C56 126 42 120 34 106Z"
          strokeWidth="1.1"
          opacity="0.72"
        />
        <path
          d="M32 132C50 132 62 142 64 156C46 156 34 146 32 132Z"
          strokeWidth="1.1"
          opacity="0.68"
        />
        {/* Outer scalloped arches & dots */}
        <path
          d="M108 0C102 30 82 54 56 68"
          strokeWidth="1"
          strokeDasharray="2 5"
          opacity="0.65"
        />
        <path
          d="M84 4C94 18 96 34 86 48C74 42 70 26 78 10"
          strokeWidth="1.05"
          opacity="0.7"
        />
        <circle cx="96" cy="58" r="1.8" fill="currentColor" stroke="none" opacity="0.6" />
        <circle cx="76" cy="84" r="1.6" fill="currentColor" stroke="none" opacity="0.55" />
        <circle cx="48" cy="170" r="1.8" fill="currentColor" stroke="none" opacity="0.55" />
      </g>
    </svg>
  );
}

/**
 * Graceful open lotus/peony botanical henna outline peeking from the hero's
 * lower-left edge beside the CTA row toward the first service card.
 */
export function HeroLowerLeftBotanical({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 180 240"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Main sweeping petals from left edge */}
        <path
          d="M-6 118C28 96 66 96 92 122C68 148 30 152 -6 132"
          strokeWidth="1.3"
          opacity="0.82"
        />
        <path
          d="M4 125C32 114 60 116 80 123"
          strokeWidth="0.9"
          opacity="0.55"
        />
        <path
          d="M-4 92C22 60 60 52 84 74C66 98 34 108 0 104"
          strokeWidth="1.2"
          opacity="0.76"
        />
        <path
          d="M6 88C30 74 54 70 72 76"
          strokeWidth="0.85"
          opacity="0.5"
        />
        <path
          d="M-4 146C28 144 64 156 80 184C50 198 18 188 -6 168"
          strokeWidth="1.2"
          opacity="0.78"
        />
        <path
          d="M6 158C28 164 52 172 68 180"
          strokeWidth="0.85"
          opacity="0.5"
        />
        {/* Upper delicate bud & leaves */}
        <path
          d="M12 68C18 42 36 22 56 12C62 34 52 56 30 68"
          strokeWidth="1.15"
          opacity="0.72"
        />
        <path
          d="M4 44C2 24 10 8 24 0"
          strokeWidth="1.05"
          opacity="0.65"
        />
        {/* Lower swirling stem & floral dots */}
        <path
          d="M16 192C36 202 52 218 58 238"
          strokeWidth="1.15"
          opacity="0.72"
        />
        <path
          d="M84 122C102 126 116 138 122 152C106 156 90 148 82 134"
          strokeWidth="1.1"
          opacity="0.65"
        />
        <circle cx="94" cy="96" r="1.9" fill="currentColor" stroke="none" opacity="0.58" />
        <circle cx="104" cy="112" r="1.5" fill="currentColor" stroke="none" opacity="0.5" />
        <circle cx="92" cy="168" r="1.8" fill="currentColor" stroke="none" opacity="0.55" />
      </g>
    </svg>
  );
}

/**
 * Ornate royal wedding-invitation / jharokha corner scroll filigree for the
 * Option A hero double-hairline antique-gold frame.
 */
export function JharokhaCornerFiligree({
  position = "top-left",
  className,
}: {
  position?: "top-left" | "bottom-left";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
      style={position === "bottom-left" ? { transform: "scaleY(-1)" } : undefined}
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Main corner paisley & curl medallion */}
        <path
          d="M6 6C16 14 26 24 22 36C18 46 8 44 10 34C12 25 22 18 36 22C46 25 44 14 34 10C22 6 12 6 6 6Z"
          strokeWidth="1.2"
          opacity="0.9"
        />
        {/* Sweeping upper horizontal scroll */}
        <path
          d="M36 12C54 8 68 18 82 14C94 11 102 6 112 8"
          strokeWidth="1.15"
          opacity="0.82"
        />
        <path
          d="M46 22C58 28 70 22 80 18"
          strokeWidth="0.95"
          opacity="0.65"
        />
        <path
          d="M62 12C66 20 74 22 78 16"
          strokeWidth="0.95"
          opacity="0.7"
        />
        {/* Sweeping vertical left scroll */}
        <path
          d="M12 36C8 54 18 68 14 82C11 94 6 102 8 112"
          strokeWidth="1.15"
          opacity="0.82"
        />
        <path
          d="M22 46C28 58 22 70 18 80"
          strokeWidth="0.95"
          opacity="0.65"
        />
        <path
          d="M12 62C20 66 22 74 16 78"
          strokeWidth="0.95"
          opacity="0.7"
        />
        {/* Central floral petal spray diagonally inward */}
        <path
          d="M24 24C34 32 42 40 48 52C38 46 30 38 24 24Z"
          strokeWidth="1.05"
          opacity="0.78"
        />
        <path
          d="M24 24C36 22 48 26 58 34C46 34 34 30 24 24Z"
          strokeWidth="1.05"
          opacity="0.74"
        />
        <path
          d="M24 24C22 36 26 48 34 58C34 46 30 34 24 24Z"
          strokeWidth="1.05"
          opacity="0.74"
        />
        {/* Delicate pearl-dot accents */}
        <circle cx="54" cy="40" r="1.6" fill="currentColor" stroke="none" opacity="0.7" />
        <circle cx="40" cy="54" r="1.6" fill="currentColor" stroke="none" opacity="0.7" />
        <circle cx="88" cy="12" r="1.5" fill="currentColor" stroke="none" opacity="0.65" />
        <circle cx="12" cy="88" r="1.5" fill="currentColor" stroke="none" opacity="0.65" />
        <circle cx="6" cy="6" r="2.2" fill="currentColor" stroke="none" opacity="0.85" />
      </g>
    </svg>
  );
}

/**
 * Multi-layered ornate Indian bridal henna lotus & paisley mandala SVG artwork
 * designed to evoke fine-line copper/rose-gold filigree etched into deep velvet burgundy.
 */
export function RoyalHennaMandala({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 360 360"
      fill="none"
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer delicate dashed halo */}
        <circle cx="180" cy="180" r="170" strokeWidth="0.8" strokeDasharray="2 7" opacity="0.52" />

        {/* Tier 4: 16 outer scalloped crown arches with lotus finials & pearl beads */}
        {Array.from({ length: 16 }).map((_, idx) => (
          <g key={`t4-${idx}`} transform={`rotate(${idx * 22.5} 180 180)`}>
            <path
              d="M150 48 C164 36 174 22 180 14 C186 22 196 36 210 48"
              strokeWidth="1.25"
              opacity="0.86"
            />
            <path
              d="M156 54 C167 44 175 32 180 24 C185 32 193 44 204 54"
              strokeWidth="0.85"
              opacity="0.58"
            />
            <path
              d="M174 28 C178 21 182 21 186 28"
              strokeWidth="0.8"
              opacity="0.65"
            />
            <circle cx="180" cy="8" r="2.2" fill="currentColor" stroke="none" opacity="0.72" />
            <circle cx="163" cy="30" r="1.1" fill="currentColor" stroke="none" opacity="0.55" />
            <circle cx="197" cy="30" r="1.1" fill="currentColor" stroke="none" opacity="0.55" />
          </g>
        ))}

        {/* Concentric framing rings */}
        <circle cx="180" cy="180" r="132" strokeWidth="1.15" opacity="0.76" />
        <circle cx="180" cy="180" r="126" strokeWidth="0.75" opacity="0.52" />

        {/* Tier 3: 16 ornate pointed ogee lotus petals with filigree veins & bead accents */}
        {Array.from({ length: 16 }).map((_, idx) => (
          <g key={`t3-${idx}`} transform={`rotate(${idx * 22.5 + 11.25} 180 180)`}>
            <path
              d="M180 54 C198 76 204 102 180 126 C156 102 162 76 180 54 Z"
              strokeWidth="1.2"
              opacity="0.88"
            />
            <path
              d="M180 65 C191 81 194 98 180 116 C166 98 169 81 180 65 Z"
              strokeWidth="0.8"
              opacity="0.6"
            />
            <path d="M180 68 V114" strokeWidth="0.75" opacity="0.5" />
            <path d="M180 82 L189 92 M180 82 L171 92" strokeWidth="0.7" opacity="0.48" />
            <circle cx="180" cy="49" r="1.5" fill="currentColor" stroke="none" opacity="0.68" />
          </g>
        ))}

        {/* Middle beaded ring */}
        <circle cx="180" cy="180" r="96" strokeWidth="1.1" opacity="0.82" />
        <circle cx="180" cy="180" r="90" strokeWidth="0.75" strokeDasharray="1.5 4.5" opacity="0.68" />

        {/* Tier 2: 12 overlapping Mughal lotus petals */}
        {Array.from({ length: 12 }).map((_, idx) => (
          <g key={`t2-${idx}`} transform={`rotate(${idx * 30} 180 180)`}>
            <path
              d="M180 88 C197 104 199 124 180 144 C161 124 163 104 180 88 Z"
              strokeWidth="1.3"
              opacity="0.92"
            />
            <path
              d="M180 98 C190 110 191 122 180 135 C169 122 170 110 180 98 Z"
              strokeWidth="0.85"
              opacity="0.62"
            />
            <path d="M180 100 V132" strokeWidth="0.75" opacity="0.52" />
          </g>
        ))}

        {/* Inner collar ring */}
        <circle cx="180" cy="180" r="56" strokeWidth="1.2" opacity="0.85" />
        <circle cx="180" cy="180" r="50" strokeWidth="0.8" opacity="0.58" />

        {/* Tier 1: 8-petal inner bridal rosette */}
        {Array.from({ length: 8 }).map((_, idx) => (
          <g key={`t1-${idx}`} transform={`rotate(${idx * 45} 180 180)`}>
            <path
              d="M180 130 C192 142 192 156 180 166 C168 156 168 142 180 130 Z"
              strokeWidth="1.25"
              opacity="0.92"
            />
            <circle cx="180" cy="149" r="2" fill="currentColor" stroke="none" opacity="0.65" />
          </g>
        ))}

        {/* Center jeweled medallion */}
        <circle cx="180" cy="180" r="18" strokeWidth="1.3" opacity="0.9" />
        <circle cx="180" cy="180" r="11" strokeWidth="0.9" opacity="0.72" />
        <circle cx="180" cy="180" r="4.5" fill="currentColor" stroke="none" opacity="0.8" />
      </g>
    </svg>
  );
}

/** Legacy alias preserved for Phase 1 imports. */
export const BrandEmblem = LotusLogoMark;
