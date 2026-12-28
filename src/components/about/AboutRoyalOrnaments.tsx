/**
 * Hand-authored dimensional SVG ornaments for the Royal Kashi Editorial
 * About page hero (`AboutRoyalHero.tsx`).
 * Zero AI icons, zero external assets — razor-sharp at 4K Retina.
 */

/**
 * Shared 7-cusp multifoil Mughal arch inner opening path in `viewBox="0 0 560 580"`.
 * Reused mathematically by both the sandstone frame and the clipped sunset ghats photo.
 */
export const MUGHAL_ARCH_OPENING_PATH =
  "M 118 580 L 118 286 " +
  "C 118 250, 146 232, 140 198 " +
  "C 162 184, 174 152, 198 134 " +
  "C 214 140, 232 104, 260 94 " +
  "C 278 100, 294 64, 326 50 " +
  "C 358 64, 374 100, 392 94 " +
  "C 420 104, 438 140, 454 134 " +
  "C 478 152, 490 184, 512 198 " +
  "C 506 232, 534 250, 534 286 " +
  "L 534 580 Z";

export function KashiSkylineSketchSvg({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 175"
      fill="none"
      className={className}
    >
      <g stroke="#B68946" strokeWidth="1.05" strokeLinecap="round" strokeLinejoin="round">
        {/* Main multi-ribbed Nagara / Kashi Vishwanath-style shikhara */}
        <path d="M40 124 L46 68 C50 42, 62 26, 70 18 C78 26, 90 42, 94 68 L100 124" />
        {/* Amalaka crown & kalash finial */}
        <ellipse cx="70" cy="18" rx="6" ry="2.2" />
        <path d="M67 16 L70 5 L73 16" />
        <circle cx="70" cy="4" r="1.6" />
        {/* Vertical shikhara urushringa ribs */}
        <path d="M70 21 L70 124" opacity="0.55" />
        <path d="M58 34 L54 124" opacity="0.5" />
        <path d="M82 34 L86 124" opacity="0.5" />
        {/* Horizontal carved tier bands */}
        <path d="M52 50 Q70 44 88 50" opacity="0.65" />
        <path d="M49 66 Q70 60 91 66" opacity="0.65" />
        <path d="M47 82 Q70 76 93 82" opacity="0.6" />
        <path d="M45 98 Q70 92 95 98" opacity="0.55" />
        {/* Miniature flanking corner spires */}
        <path d="M32 124 L35 90 C38 78, 43 72, 46 68" />
        <path d="M94 68 C98 74, 102 80, 104 92 L106 124" />
        {/* Arched sanctum doorway */}
        <path d="M60 124 L60 105 C60 97, 80 97, 80 105 L80 124" opacity="0.72" />

        {/* Far-left smaller spire & ghat pavilion */}
        <path d="M12 126 L16 86 C19 72, 23 64, 27 59 C30 64, 34 72, 36 86" />
        <path d="M27 59 L27 51" />
        <path d="M0 102 L14 102 M0 112 L13 112" opacity="0.65" />

        {/* Right secondary mandapa spires & arched haveli */}
        <path d="M108 124 L112 94 C116 80, 124 72, 130 67 C136 72, 144 80, 148 94 L152 124" />
        <path d="M130 67 L130 58" />
        <path d="M114 96 Q130 90 146 96" opacity="0.55" />
        <path d="M118 124 L118 110 C118 104, 142 104, 142 110 L142 124" opacity="0.65" />

        <path d="M152 124 L152 98 L194 98 L194 124" opacity="0.72" />
        <path d="M158 98 C164 85, 182 85, 188 98" opacity="0.62" />
        <path d="M173 88 L173 82" opacity="0.6" />
        <path d="M162 124 L162 112 C162 106, 174 106, 174 112 L174 124" opacity="0.55" />
        <path d="M178 124 L178 112 C178 106, 188 106, 188 112 L188 124" opacity="0.55" />
        <path d="M194 124 L232 124 L232 108 L266 108 L266 124" opacity="0.55" />

        {/* Layered ghat steps descending to the Ganga */}
        <path d="M0 124 L288 124" strokeWidth="1.2" />
        <path d="M0 131 L252 131" opacity="0.72" />
        <path d="M0 138 L224 138" opacity="0.58" />
        <path d="M0 145 L186 145" opacity="0.45" />

        {/* Subtle rowboat silhouette & serene river lines */}
        <path d="M176 142 C188 139, 206 139, 218 142 C210 146, 184 146, 176 142 Z" opacity="0.55" />
        <path d="M10 154 Q46 150 82 154 T154 154 T226 154" opacity="0.42" />
        <path d="M30 163 Q76 160 122 163 T214 163" opacity="0.3" />
        <path d="M242 152 Q292 148 352 152" opacity="0.3" />
      </g>
    </svg>
  );
}

export function HeadlineGoldFlourishSvg({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 210 28"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="headline-flourish-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#A87A32" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#D6AD64" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#9E712C" stopOpacity="0.18" />
        </linearGradient>
      </defs>
      <path
        d="M2 18 C42 4, 88 8, 128 17 C160 24, 186 20, 208 10 C184 22, 158 26, 126 19 C88 10, 44 8, 2 20 Z"
        fill="url(#headline-flourish-grad)"
      />
    </svg>
  );
}

export function AntiqueBrassLanternSvg({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 120 280"
      fill="none"
      className={className}
    >
      <defs>
        <radialGradient id="lantern-aura" cx="50%" cy="56%" r="50%">
          <stop offset="0%" stopColor="#FFE196" stopOpacity="0.7" />
          <stop offset="45%" stopColor="#F5B952" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F5B952" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="lantern-core" cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#FFFDF2" />
          <stop offset="40%" stopColor="#FFE28F" />
          <stop offset="78%" stopColor="#D68E2F" />
          <stop offset="100%" stopColor="#8A4F16" />
        </radialGradient>
        <linearGradient id="brass-body" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6E4518" />
          <stop offset="28%" stopColor="#D6A957" />
          <stop offset="52%" stopColor="#F5DA9A" />
          <stop offset="76%" stopColor="#B88332" />
          <stop offset="100%" stopColor="#5C3612" />
        </linearGradient>
        <linearGradient id="brass-dark" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#8C5D22" />
          <stop offset="100%" stopColor="#4A2B0E" />
        </linearGradient>
      </defs>

      {/* Soft warm light halo around glowing glass core */}
      <circle cx="60" cy="176" r="56" fill="url(#lantern-aura)" />

      {/* Hanging chain links */}
      <g stroke="url(#brass-body)" strokeWidth="2.8" fill="none">
        <line x1="60" y1="0" x2="60" y2="16" />
        <ellipse cx="60" cy="24" rx="4.2" ry="7.5" />
        <ellipse cx="60" cy="39" rx="3.2" ry="7.5" />
        <ellipse cx="60" cy="54" rx="4.2" ry="7.5" />
        <ellipse cx="60" cy="69" rx="3.2" ry="7.5" />
        <ellipse cx="60" cy="84" rx="5.5" ry="6" />
      </g>

      {/* Finial spire */}
      <path d="M56 96 L60 88 L64 96 Z" fill="url(#brass-body)" />
      <circle cx="60" cy="100" r="5" fill="url(#brass-body)" stroke="#5C3612" strokeWidth="0.9" />

      {/* Domed pierced Mughal brass cap */}
      <path
        d="M36 132 C38 114, 48 106, 60 103 C72 106, 82 114, 84 132 Z"
        fill="url(#brass-body)"
        stroke="#4A2B0E"
        strokeWidth="1.2"
      />
      <path d="M40 124 Q60 118 80 124" stroke="#4A2B0E" strokeWidth="0.9" opacity="0.65" />
      <path d="M44 116 Q60 111 76 116" stroke="#FFF2C6" strokeWidth="0.8" opacity="0.65" />
      {/* Cap collar rim */}
      <rect x="27" y="131" width="66" height="8" rx="4" fill="url(#brass-body)" stroke="#4A2B0E" strokeWidth="1" />

      {/* Glowing octagonal glass body */}
      <path
        d="M32 139 L24 166 L30 206 L90 206 L96 166 L88 139 Z"
        fill="url(#lantern-core)"
        stroke="#6E4518"
        strokeWidth="1.8"
      />

      {/* Pierced jaali brass ribs & arched latticework over glowing glass */}
      <g stroke="#7A4C1B" strokeWidth="1.6" fill="none">
        <path d="M44 139 L38 166 L44 206" />
        <path d="M60 139 L60 206" />
        <path d="M76 139 L82 166 L76 206" />
        <path d="M27 166 L93 166" />
        {/* Delicate arch cutouts */}
        <path d="M31 158 C34 146, 40 146, 42 158" strokeWidth="1.2" />
        <path d="M46 158 C50 144, 56 144, 58 158" strokeWidth="1.2" />
        <path d="M62 158 C64 144, 70 144, 74 158" strokeWidth="1.2" />
        <path d="M78 158 C80 146, 86 146, 89 158" strokeWidth="1.2" />
        {/* Lower geometric diamonds */}
        <path d="M33 176 L41 186 L34 196" strokeWidth="1.1" />
        <path d="M45 186 L52 174 L59 186 L52 198 Z" strokeWidth="1.1" />
        <path d="M61 186 L68 174 L75 186 L68 198 Z" strokeWidth="1.1" />
        <path d="M87 176 L79 186 L86 196" strokeWidth="1.1" />
      </g>

      {/* Bottom flame center glint */}
      <path
        d="M60 162 C64 170, 64 179, 60 183 C56 179, 56 170, 60 162 Z"
        fill="#FFFFFF"
        opacity="0.88"
      />

      {/* Base brass collar & hanging drop finial */}
      <rect x="26" y="205" width="68" height="8" rx="4" fill="url(#brass-body)" stroke="#4A2B0E" strokeWidth="1" />
      <path
        d="M36 213 L50 227 L70 227 L84 213 Z"
        fill="url(#brass-body)"
        stroke="#4A2B0E"
        strokeWidth="1.1"
      />
      <ellipse cx="60" cy="233" rx="6" ry="5" fill="url(#brass-dark)" />
      <path d="M60 238 C64 244, 63 251, 60 255 C57 251, 56 244, 60 238 Z" fill="url(#brass-body)" stroke="#4A2B0E" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * Large carved sandstone cusped/multifoil Mughal architectural arch frame.
 * Leaves the inner `MUGHAL_ARCH_OPENING_PATH` completely transparent so the
 * sunset Varanasi ghats & bridal photography shine through from behind.
 */
export function MughalCuspedArchFrameSvg({ className }: { className?: string }) {
  // Outer rectangle with inner multifoil cutout via fillRule="evenodd"
  const outerFrameCutout = `M 0 0 H 560 V 580 H 0 Z ${MUGHAL_ARCH_OPENING_PATH}`;

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 560 580"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="mughal-stone-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FAF0E1" stopOpacity="0" />
          <stop offset="32%" stopColor="#F4E3C8" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#DEC198" stopOpacity="0.98" />
        </linearGradient>
        <mask id="arch-spandrel-feather">
          <rect x="0" y="0" width="560" height="580" fill="url(#spandrel-mask-grad)" />
        </mask>
        <linearGradient id="spandrel-mask-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" />
          <stop offset="14%" stopColor="#888888" />
          <stop offset="28%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
        <linearGradient id="mughal-bevel-rim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#B88E56" />
          <stop offset="40%" stopColor="#F5E5C7" />
          <stop offset="70%" stopColor="#C9A263" />
          <stop offset="100%" stopColor="#9C7134" />
        </linearGradient>
        <linearGradient id="pilaster-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#C8A677" />
          <stop offset="32%" stopColor="#FBF1E0" />
          <stop offset="68%" stopColor="#E6CEAB" />
          <stop offset="100%" stopColor="#A8814D" />
        </linearGradient>
        <filter id="arch-inner-shadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#5C3B1C" floodOpacity="0.28" />
        </filter>
      </defs>

      {/* Subtle carved sandstone spandrel framing the top/left of arch opening (softly feathered on left edge) */}
      <path
        d={outerFrameCutout}
        fill="url(#mughal-stone-bg)"
        fillRule="evenodd"
        mask="url(#arch-spandrel-feather)"
      />

      {/* Double carved gold-stone inner rim bevel around cusped opening */}
      <path
        d={MUGHAL_ARCH_OPENING_PATH}
        stroke="url(#mughal-bevel-rim)"
        strokeWidth="18"
        strokeLinejoin="round"
        filter="url(#arch-inner-shadow)"
      />
      <path
        d={MUGHAL_ARCH_OPENING_PATH}
        stroke="#FFF8EC"
        strokeWidth="7"
        strokeLinejoin="round"
        opacity="0.88"
      />
      <path
        d={MUGHAL_ARCH_OPENING_PATH}
        stroke="#B88B4A"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Subtle carved arabesque relief arcs on upper-left & upper-right spandrels */}
      <g stroke="#B88B4A" strokeWidth="1.1" opacity="0.52" fill="none">
        <path d="M126 176 C126 98, 178 46, 250 38" />
        <path d="M148 160 C162 110, 198 76, 248 64" strokeDasharray="3 5" />
        <circle cx="176" cy="76" r="14" />
        <circle cx="176" cy="76" r="7" />
        <path d="M176 58 L176 94 M158 76 L194 76" opacity="0.65" />
        <circle cx="218" cy="48" r="7" />
        <circle cx="146" cy="118" r="7" />
        {/* Crown lotus crest above keystone */}
        <path d="M326 24 C332 34, 332 42, 326 48 C320 42, 320 34, 326 24 Z" fill="#D8B574" fillOpacity="0.45" />
        <path d="M312 34 C318 36, 322 41, 325 48 C316 47, 311 41, 312 34 Z" fill="#D8B574" fillOpacity="0.32" />
        <path d="M340 34 C334 36, 330 41, 327 48 C336 47, 341 41, 340 34 Z" fill="#D8B574" fillOpacity="0.32" />
        {/* Outer left framing pilaster moulding line */}
        <rect x="74" y="0" width="28" height="580" fill="url(#pilaster-grad)" stroke="#C4A06C" strokeWidth="1" />
        <line x1="82" y1="0" x2="82" y2="580" stroke="#9C733C" strokeWidth="0.9" opacity="0.55" />
        <line x1="94" y1="0" x2="94" y2="580" stroke="#9C733C" strokeWidth="0.9" opacity="0.55" />
        {/* Pilaster carved capital band */}
        <rect x="68" y="276" width="40" height="14" rx="3" fill="url(#mughal-bevel-rim)" stroke="#8E6624" strokeWidth="0.9" />
      </g>

      {/* Delicate white jasmine & olive-green leaf sprig peeking at top-left arch edge */}
      <g>
        <path d="M114 0 C118 28, 128 52, 152 68" stroke="#6E7A45" strokeWidth="2.2" fill="none" />
        <ellipse cx="122" cy="24" rx="14" ry="5.5" transform="rotate(-38 122 24)" fill="#7E8D4D" opacity="0.85" />
        <ellipse cx="144" cy="36" rx="13" ry="5" transform="rotate(-18 144 36)" fill="#6C7A3D" opacity="0.85" />
        <ellipse cx="108" cy="40" rx="12" ry="5" transform="rotate(24 108 40)" fill="#89985A" opacity="0.8" />
        {/* Jasmine blossom */}
        <g transform="translate(114 54)">
          <circle cx="0" cy="-7" r="5" fill="#FFF9EE" stroke="#E5D1AF" strokeWidth="0.6" />
          <circle cx="7" cy="-2" r="5" fill="#FFF9EE" stroke="#E5D1AF" strokeWidth="0.6" />
          <circle cx="4" cy="6" r="5" fill="#FFF5E6" stroke="#E5D1AF" strokeWidth="0.6" />
          <circle cx="-4" cy="6" r="5" fill="#FFF5E6" stroke="#E5D1AF" strokeWidth="0.6" />
          <circle cx="-7" cy="-2" r="5" fill="#FFF9EE" stroke="#E5D1AF" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="3" fill="#E8BE67" />
        </g>
        <g transform="translate(142 66) scale(0.75)">
          <circle cx="0" cy="-7" r="5" fill="#FFF9EE" stroke="#E5D1AF" strokeWidth="0.6" />
          <circle cx="7" cy="-2" r="5" fill="#FFF9EE" stroke="#E5D1AF" strokeWidth="0.6" />
          <circle cx="4" cy="6" r="5" fill="#FFF5E6" stroke="#E5D1AF" strokeWidth="0.6" />
          <circle cx="-4" cy="6" r="5" fill="#FFF5E6" stroke="#E5D1AF" strokeWidth="0.6" />
          <circle cx="-7" cy="-2" r="5" fill="#FFF9EE" stroke="#E5D1AF" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="3" fill="#E8BE67" />
        </g>
      </g>
    </svg>
  );
}

/**
 * Dimensional foreground still-life: engraved antique-brass bowl overflowing
 * with olive-green organic henna powder + glowing brass diya resting beside it.
 */
export function HennaBowlAndDiyaSvg({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 260 140"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="bowl-brass" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6B4417" />
          <stop offset="28%" stopColor="#E4BD6C" />
          <stop offset="52%" stopColor="#FFF0BA" />
          <stop offset="78%" stopColor="#B88332" />
          <stop offset="100%" stopColor="#5C3612" />
        </linearGradient>
        <linearGradient id="henna-mound" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#9C9A42" />
          <stop offset="48%" stopColor="#6E702B" />
          <stop offset="100%" stopColor="#464718" />
        </linearGradient>
        <radialGradient id="diya-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF3BA" stopOpacity="0.85" />
          <stop offset="40%" stopColor="#F5B145" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F5B145" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="diya-flame" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#E87D1E" />
          <stop offset="50%" stopColor="#FFD25A" />
          <stop offset="100%" stopColor="#FFFFFF" />
        </linearGradient>
      </defs>

      {/* Soft grounded contact shadows */}
      <ellipse cx="94" cy="122" rx="64" ry="9" fill="#4A2A15" opacity="0.26" />
      <ellipse cx="198" cy="126" rx="34" ry="6.5" fill="#4A2A15" opacity="0.24" />

      {/* Organic henna powder mound inside brass bowl */}
      <path
        d="M36 60 Q72 22, 94 20 Q118 22, 152 60 Z"
        fill="url(#henna-mound)"
      />
      {/* Subtle organic texture specks on henna mound */}
      <g fill="#B9B258" opacity="0.55">
        <circle cx="80" cy="40" r="1.4" />
        <circle cx="98" cy="34" r="1.2" />
        <circle cx="112" cy="44" r="1.5" />
        <circle cx="66" cy="48" r="1.1" />
        <circle cx="126" cy="50" r="1.2" />
        <circle cx="92" cy="49" r="1.4" />
      </g>
      <g fill="#3E3E14" opacity="0.45">
        <circle cx="86" cy="44" r="1.2" />
        <circle cx="106" cy="38" r="1.1" />
        <circle cx="72" cy="52" r="1.3" />
        <circle cx="118" cy="52" r="1.2" />
      </g>

      {/* Engraved Antique Brass Bowl */}
      <path
        d="M28 60 C28 96, 52 114, 94 114 C136 114, 160 96, 160 60 Z"
        fill="url(#bowl-brass)"
        stroke="#5C3612"
        strokeWidth="1.2"
      />
      {/* Bowl top lip */}
      <ellipse cx="94" cy="60" rx="66" ry="11" fill="none" stroke="url(#bowl-brass)" strokeWidth="4.5" />
      <ellipse cx="94" cy="60" rx="65" ry="9.5" fill="none" stroke="#FFF2C6" strokeWidth="1" opacity="0.7" />
      {/* Engraved lotus-scroll band */}
      <path
        d="M36 78 Q52 90 68 78 T100 78 T132 78 T152 78"
        stroke="#6B4417"
        strokeWidth="1.2"
        opacity="0.65"
        fill="none"
      />
      <path
        d="M44 92 Q94 104 144 92"
        stroke="#6B4417"
        strokeWidth="1"
        strokeDasharray="3 4"
        opacity="0.58"
        fill="none"
      />
      {/* Foot ring base */}
      <path
        d="M64 112 L58 122 Q94 126 130 122 L124 112 Z"
        fill="url(#bowl-brass)"
        stroke="#4E2D0F"
        strokeWidth="1"
      />

      {/* Glowing Brass Diya beside bowl */}
      <circle cx="198" cy="70" r="46" fill="url(#diya-glow)" />
      {/* Diya cup & pedestal */}
      <path
        d="M170 98 C170 112, 182 118, 198 118 C214 118, 226 112, 226 98 Z"
        fill="url(#bowl-brass)"
        stroke="#5C3612"
        strokeWidth="1.1"
      />
      <ellipse cx="198" cy="98" rx="28" ry="6" fill="#7D4F1B" stroke="url(#bowl-brass)" strokeWidth="2.5" />
      <path d="M186 118 L182 126 Q198 129 214 126 L210 118 Z" fill="url(#bowl-brass)" stroke="#4E2D0F" strokeWidth="1" />
      {/* Glowing flame */}
      <path
        d="M198 54 C205 68, 207 82, 198 92 C189 82, 191 68, 198 54 Z"
        fill="url(#diya-flame)"
      />
      <path
        d="M198 68 C201 75, 202 84, 198 89 C194 84, 195 75, 198 68 Z"
        fill="#FFFFFF"
        opacity="0.9"
      />
    </svg>
  );
}

/**
 * Rich deep burgundy Banarasi silk corner drape with woven champagne-gold zari border.
 */
export function BanarasiZariDrapeSvg({
  variant,
  className,
}: {
  variant: "top-right" | "bottom-right";
  className?: string;
}) {
  if (variant === "top-right") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 280 180"
        fill="none"
        className={className}
      >
        <defs>
          <linearGradient id="silk-top-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7C1426" />
            <stop offset="48%" stopColor="#520A17" />
            <stop offset="100%" stopColor="#2F050D" />
          </linearGradient>
        </defs>
        <path
          d="M0 0 H280 V180 C215 152, 172 110, 128 96 C78 80, 42 40, 0 0 Z"
          fill="url(#silk-top-grad)"
        />
        {/* Silk fold highlights */}
        <path
          d="M68 0 C118 46, 176 74, 280 120"
          stroke="#9E2A3B"
          strokeWidth="6"
          opacity="0.4"
        />
        <path
          d="M138 0 C180 34, 224 58, 280 82"
          stroke="#26040A"
          strokeWidth="10"
          opacity="0.55"
        />
        {/* Woven gold zari border edge */}
        <path
          d="M0 0 C42 40, 78 80, 128 96 C172 110, 215 152, 280 180"
          stroke="#D4AA5F"
          strokeWidth="3"
          opacity="0.82"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 380 165"
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient id="silk-btm-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#32050D" />
          <stop offset="52%" stopColor="#651221" />
          <stop offset="100%" stopColor="#85192B" />
        </linearGradient>
      </defs>
      <path
        d="M0 165 C98 118, 218 82, 380 0 V165 Z"
        fill="url(#silk-btm-grad)"
      />
      {/* Sculpted silk fold shadows & highlights */}
      <path
        d="M64 165 C154 126, 260 88, 380 28"
        stroke="#220308"
        strokeWidth="10"
        opacity="0.5"
      />
      <path
        d="M128 165 C216 130, 304 94, 380 58"
        stroke="#9B273A"
        strokeWidth="5"
        opacity="0.38"
      />
      {/* Fine woven Banarasi gold zari edging & subtle motifs */}
      <path
        d="M0 165 C98 118, 218 82, 380 0"
        stroke="#D9B166"
        strokeWidth="3"
        opacity="0.85"
      />
      <g stroke="#E5C78E" strokeWidth="1" opacity="0.6" fill="none">
        <path d="M292 142 C298 130, 308 128, 314 136 C306 144, 298 148, 292 142 Z" />
        <path d="M326 126 C334 114, 344 112, 350 120 C342 128, 334 132, 326 126 Z" />
        <circle cx="304" cy="138" r="2.5" />
        <circle cx="338" cy="122" r="2.5" />
        <path d="M334 152 Q352 140 374 134" strokeDasharray="3 4" />
      </g>
    </svg>
  );
}
