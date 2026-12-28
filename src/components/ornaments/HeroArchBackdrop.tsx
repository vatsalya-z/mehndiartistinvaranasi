/**
 * Concept B — "Golden-Hour Architectural Light & Fluted-Glass Arches"
 * Dedicated Hero backdrop matching `GalleryArchBackdrop` so the Hero,
 * 6 Service Cards, and 3D Gallery read as one sunlit luxury heritage pavilion.
 * Pure lightweight CSS + SVG (zero heavy raster images).
 */
export function HeroArchBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[5] overflow-hidden"
    >
      {/* Subtle architectural wall depth vignette along far left margin */}
      <div
        className="absolute inset-y-0 left-0 w-[26%]"
        style={{
          background:
            "linear-gradient(90deg, rgba(224, 202, 173, 0.56) 0%, rgba(240, 224, 198, 0.2) 58%, transparent 100%)",
        }}
      />

      {/* Golden-hour diagonal colonnade sunlight beams, blurred window shadows & bokeh */}
      <svg
        viewBox="0 0 1440 620"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-95"
      >
        <defs>
          <filter id="hgh-shadow-blur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="hgh-ray-blur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <linearGradient id="hgh-sun-ray" x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#FFF0CA" stopOpacity="0.68" />
            <stop offset="52%" stopColor="#FFE4A8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#FFF7EB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hgh-wall-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C4A882" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#D7BF9D" stopOpacity="0.06" />
          </linearGradient>
          <radialGradient id="hgh-bokeh-orb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF2CE" stopOpacity="0.72" />
            <stop offset="48%" stopColor="#E4BE7B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#C49A55" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Diagonal late-afternoon sunlit rays streaming from left archway */}
        <polygon
          points="0,20 350,0 500,260 0,480"
          fill="url(#hgh-sun-ray)"
          filter="url(#hgh-ray-blur)"
        />
        <polygon
          points="0,310 290,180 410,360 0,580"
          fill="url(#hgh-sun-ray)"
          opacity="0.7"
          filter="url(#hgh-ray-blur)"
        />

        {/* Soft blurred colonnade slat shadows behind copy (subtle, crisp legibility) */}
        <g filter="url(#hgh-shadow-blur)" opacity="0.7">
          <rect
            x="64"
            y="84"
            width="240"
            height="18"
            rx="9"
            transform="rotate(-17 184 93)"
            fill="url(#hgh-wall-shadow)"
          />
          <rect
            x="40"
            y="186"
            width="265"
            height="24"
            rx="12"
            transform="rotate(-17 172 198)"
            fill="url(#hgh-wall-shadow)"
          />
          <rect
            x="92"
            y="348"
            width="210"
            height="16"
            rx="8"
            transform="rotate(-17 197 356)"
            fill="url(#hgh-wall-shadow)"
          />
        </g>

        {/* Airy golden-hour bokeh light blooms grazing left fluted arch */}
        <circle cx="96" cy="210" r="96" fill="url(#hgh-bokeh-orb)" />
        <circle cx="152" cy="450" r="68" fill="url(#hgh-bokeh-orb)" opacity="0.58" />
        <circle cx="520" cy="110" r="76" fill="url(#hgh-bokeh-orb)" opacity="0.4" />
      </svg>

      {/* Left Sculpted Sandstone Archway with Backlit Carved Kashi Jaali Pattern */}
      <div className="absolute -left-[26px] bottom-10 top-3 w-[52px] sm:-left-10 sm:bottom-12 sm:top-5 sm:w-[80px] lg:-left-14 lg:top-6 lg:w-[108px] xl:-left-10 xl:w-[134px]">
        <div className="relative h-full w-full rounded-t-[999px] border border-[#E5D3B8] bg-gradient-to-br from-[#FBF4E8] via-[#F2E4CE] to-[#DFC8A6] p-[5px] shadow-[20px_18px_46px_-16px_rgba(92,62,28,0.28),inset_2px_2px_0_rgba(255,255,255,0.85)] sm:p-[7px] lg:p-[10px] xl:p-[13px]">
          <div className="relative h-full w-full rounded-t-[999px] border-[1.5px] border-[#C9A263]/88 bg-[#E8D2AF] p-[2px] shadow-[inset_4px_6px_16px_rgba(102,70,30,0.24)] sm:border-[2px]">
            {/* Backlit warm amber-ivory glass behind the carved jaali screen */}
            <div
              className="relative h-full w-full overflow-hidden rounded-t-[999px]"
              style={{
                background:
                  "radial-gradient(ellipse 95% 65% at 62% 36%, #FFFDF5 0%, #F7E6C8 48%, #E6C798 100%)",
              }}
            >
              {/* Bespoke 3D carved Kashi Jaali & Star-Lotus architectural lattice */}
              <svg
                aria-hidden="true"
                className="absolute inset-0 h-full w-full"
                viewBox="0 0 112 460"
                preserveAspectRatio="xMidYMid slice"
              >
                <defs>
                  <pattern
                    id="hero-kashi-jaali"
                    width="44"
                    height="44"
                    patternUnits="userSpaceOnUse"
                  >
                    {/* Fine double lattice diagonal crossbars */}
                    <path
                      d="M0 22 L22 0 L44 22 L22 44 Z"
                      fill="none"
                      stroke="#C49A55"
                      strokeWidth="0.9"
                      opacity="0.55"
                    />
                    {/* Recessed depth shadow layer shifted slightly for 3D carved stone feel */}
                    <g transform="translate(1 1.4)" opacity="0.28">
                      <path
                        d="M22 4 C29 11 33 16 39 22 C33 28 29 33 22 40 C15 33 11 28 5 22 C11 16 15 11 22 4 Z"
                        fill="none"
                        stroke="#7D5A2A"
                        strokeWidth="1.5"
                      />
                      <circle cx="22" cy="22" r="5.5" fill="none" stroke="#7D5A2A" strokeWidth="1.3" />
                    </g>
                    {/* Interlocking ogee / quatrefoil Mughal arch diamond */}
                    <path
                      d="M22 4 C29 11 33 16 39 22 C33 28 29 33 22 40 C15 33 11 28 5 22 C11 16 15 11 22 4 Z"
                      fill="#FFF8E8"
                      fillOpacity="0.28"
                      stroke="#B88A40"
                      strokeWidth="1.45"
                    />
                    {/* Inner sculpted petal cusps */}
                    <path
                      d="M22 10 C25 15 29 19 34 22 C29 25 25 29 22 34 C19 29 15 25 10 22 C15 19 19 15 22 10 Z"
                      fill="none"
                      stroke="#D3AA66"
                      strokeWidth="1"
                    />
                    {/* Centered 8-petal geometric star-lotus rosette */}
                    <g transform="translate(22 22)">
                      <path
                        d="M0 -6.5 L2 -2 L6.5 0 L2 2 L0 6.5 L-2 2 L-6.5 0 L-2 -2 Z"
                        fill="#C49A55"
                        fillOpacity="0.32"
                        stroke="#A87A32"
                        strokeWidth="0.9"
                      />
                      <circle cx="0" cy="0" r="1.8" fill="#9E712C" />
                    </g>
                    {/* Corner intersection pearl-lotus nodes */}
                    <circle cx="0" cy="0" r="2.2" fill="#B98D47" opacity="0.85" />
                    <circle cx="44" cy="0" r="2.2" fill="#B98D47" opacity="0.85" />
                    <circle cx="0" cy="44" r="2.2" fill="#B98D47" opacity="0.85" />
                    <circle cx="44" cy="44" r="2.2" fill="#B98D47" opacity="0.85" />
                    <circle cx="22" cy="0" r="1.2" fill="#C9A263" opacity="0.75" />
                    <circle cx="22" cy="44" r="1.2" fill="#C9A263" opacity="0.75" />
                    <circle cx="0" cy="22" r="1.2" fill="#C9A263" opacity="0.75" />
                    <circle cx="44" cy="22" r="1.2" fill="#C9A263" opacity="0.75" />
                  </pattern>
                </defs>

                {/* Main carved lattice fill */}
                <rect x="0" y="0" width="112" height="460" fill="url(#hero-kashi-jaali)" />

                {/* Scalloped golden inner arch border accent near crown */}
                <path
                  d="M10 66 Q56 2 102 66"
                  fill="none"
                  stroke="#B88A40"
                  strokeWidth="1.2"
                  strokeDasharray="3 4"
                  opacity="0.72"
                />
                <path
                  d="M56 12 C60 19 60 25 56 30 C52 25 52 19 56 12 Z"
                  fill="#D6AE6C"
                  fillOpacity="0.6"
                  stroke="#9C702B"
                  strokeWidth="1"
                />
              </svg>

              {/* Soft diagonal golden-hour sunlit glass sheen overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255, 250, 232, 0.54) 0%, rgba(255, 246, 222, 0.06) 48%, rgba(164, 126, 74, 0.16) 100%)",
                }}
              />
            </div>
          </div>
          {/* Grounding stone plinth lip */}
          <div className="absolute -bottom-[6px] -right-[10px] left-0 h-[7px] rounded-r-full bg-gradient-to-r from-[#E0CCA9] via-[#F5EAD7] to-[#CFAF82] shadow-[0_6px_14px_-4px_rgba(92,62,28,0.3)]" />
        </div>
      </div>

      {/* Subtle golden hairline finishing bottom of hero wall */}
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#C49A55]/35 to-transparent" />
    </div>
  );
}
