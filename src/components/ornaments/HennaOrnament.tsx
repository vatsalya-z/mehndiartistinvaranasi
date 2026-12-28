import { cn } from "@/lib/cn";

interface OrnamentProps {
  className?: string;
}

/**
 * Multi-petal royal lotus brand mark matching the approved visual reference.
 * Original hand-authored SVG — never AI-generated.
 */
export function LotusLogoMark({ className }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 64 46"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <defs>
        <linearGradient id="lotus-gold-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#E5C78E" />
          <stop offset="50%" stopColor="#C49A55" />
          <stop offset="100%" stopColor="#8E6624" />
        </linearGradient>
      </defs>
      {/* Center tall petal */}
      <path
        d="M32 4C37 12 39 24 32 34C25 24 27 12 32 4Z"
        stroke="url(#lotus-gold-grad)"
        strokeWidth="2.1"
        strokeLinejoin="round"
        fill="#FFF7EB"
        fillOpacity="0.45"
      />
      <path
        d="M32 10V31"
        stroke="url(#lotus-gold-grad)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Inner left & right petals */}
      <path
        d="M20 11C26 14 31 23 31 35C22 33 17 22 20 11Z"
        stroke="url(#lotus-gold-grad)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M44 11C38 14 33 23 33 35C42 33 47 22 44 11Z"
        stroke="url(#lotus-gold-grad)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Mid left & right petals */}
      <path
        d="M9 21C18 19 26 24 30 36C19 37 11 31 9 21Z"
        stroke="url(#lotus-gold-grad)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M55 21C46 19 38 24 34 36C45 37 53 31 55 21Z"
        stroke="url(#lotus-gold-grad)"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      {/* Outer cradling petals */}
      <path
        d="M4 33C13 30 22 32 30 38C18 41 9 39 4 33Z"
        stroke="url(#lotus-gold-grad)"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M60 33C51 30 42 32 34 38C46 41 55 39 60 33Z"
        stroke="url(#lotus-gold-grad)"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Golden base arc */}
      <path
        d="M14 40C22 43 42 43 50 40"
        stroke="url(#lotus-gold-grad)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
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

/** Legacy alias preserved for Phase 1 imports. */
export const BrandEmblem = LotusLogoMark;
