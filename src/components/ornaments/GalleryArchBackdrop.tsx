/**
 * Fresh Concept B — "Golden-Hour Architectural Light & Fluted-Glass Arches"
 * Pure lightweight CSS + SVG backdrop (zero heavy raster images).
 * Creates sunlit late-afternoon diagonal colonnade shadows, soft warm golden
 * bokeh blooms, and symmetrical sculpted fluted-glass archways flanking the
 * central 3D half front-circle mehndi gallery.
 */
export function GalleryArchBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Subtle sunlit side wall vignetting & luminous center wall spotlight */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(226, 206, 179, 0.52) 0%, rgba(242, 227, 205, 0.16) 19%, rgba(255, 252, 247, 0) 34%, rgba(255, 252, 247, 0) 66%, rgba(242, 227, 205, 0.16) 81%, rgba(226, 206, 179, 0.52) 100%)",
        }}
      />

      {/* Diagonal golden-hour colonnade sunlight & soft blurred window shadows */}
      <svg
        viewBox="0 0 1440 680"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-90"
      >
        <defs>
          <filter id="gh-shadow-blur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <filter id="gh-ray-blur" x="-15%" y="-15%" width="130%" height="130%">
            <feGaussianBlur stdDeviation="24" />
          </filter>
          <linearGradient id="gh-sun-ray-left" x1="0%" y1="0%" x2="100%" y2="85%">
            <stop offset="0%" stopColor="#FFEBC2" stopOpacity="0.65" />
            <stop offset="55%" stopColor="#FFE4AC" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#FFF7EB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gh-sun-ray-right" x1="100%" y1="0%" x2="0%" y2="85%">
            <stop offset="0%" stopColor="#FFEBC2" stopOpacity="0.58" />
            <stop offset="55%" stopColor="#FFE4AC" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#FFF7EB" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="gh-wall-shadow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C9AF8B" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#D7C09F" stopOpacity="0.06" />
          </linearGradient>
          <radialGradient id="gh-bokeh-orb" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF1CA" stopOpacity="0.72" />
            <stop offset="48%" stopColor="#E4BE7B" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#C49A55" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Left wing soft diagonal sunlight beams */}
        <polygon
          points="0,40 310,0 430,240 0,490"
          fill="url(#gh-sun-ray-left)"
          filter="url(#gh-ray-blur)"
        />
        <polygon
          points="0,330 270,190 360,340 0,580"
          fill="url(#gh-sun-ray-left)"
          opacity="0.75"
          filter="url(#gh-ray-blur)"
        />

        {/* Right wing soft diagonal window shadows & light slats (Aman pavilion vibe) */}
        <polygon
          points="1440,55 1120,210 1190,390 1440,260"
          fill="url(#gh-sun-ray-right)"
          filter="url(#gh-ray-blur)"
        />
        <g filter="url(#gh-shadow-blur)" opacity="0.72">
          <rect
            x="1195"
            y="88"
            width="180"
            height="16"
            rx="8"
            transform="rotate(-18 1285 96)"
            fill="url(#gh-wall-shadow)"
          />
          <rect
            x="1175"
            y="185"
            width="210"
            height="26"
            rx="13"
            transform="rotate(-18 1280 198)"
            fill="url(#gh-wall-shadow)"
          />
          <rect
            x="1185"
            y="290"
            width="195"
            height="18"
            rx="9"
            transform="rotate(-18 1282 299)"
            fill="url(#gh-wall-shadow)"
          />
          {/* Subtle left dappled architectural shadow */}
          <rect
            x="68"
            y="130"
            width="190"
            height="22"
            rx="11"
            transform="rotate(-16 163 141)"
            fill="url(#gh-wall-shadow)"
          />
          <rect
            x="44"
            y="240"
            width="220"
            height="16"
            rx="8"
            transform="rotate(-16 154 248)"
            fill="url(#gh-wall-shadow)"
          />
        </g>

        {/* Airy golden-hour bokeh light orbs grazing outer edges */}
        <circle cx="96" cy="240" r="88" fill="url(#gh-bokeh-orb)" />
        <circle cx="145" cy="490" r="64" fill="url(#gh-bokeh-orb)" opacity="0.6" />
        <circle cx="1348" cy="260" r="92" fill="url(#gh-bokeh-orb)" />
        <circle cx="1296" cy="500" r="58" fill="url(#gh-bokeh-orb)" opacity="0.58" />
      </svg>

      {/* Subtle architectural floor plane reflection band grounding both arches */}
      <div
        className="absolute inset-x-0 bottom-0 h-24 sm:h-28"
        style={{
          background:
            "linear-gradient(180deg, rgba(235, 219, 195, 0) 0%, rgba(232, 213, 186, 0.36) 45%, rgba(226, 206, 178, 0.56) 100%)",
        }}
      />

      {/* LEFT Sculpted Sandstone & Fluted-Glass Archway (visible across mobile, tablet & desktop) */}
      <div className="absolute -left-[25px] bottom-14 top-12 w-[48px] sm:-left-9 sm:bottom-12 sm:top-14 sm:w-[76px] lg:-left-11 lg:w-[108px] xl:-left-8 xl:w-[138px]">
        {/* Outer carved plaster arch bevel */}
        <div className="relative h-full w-full rounded-t-[999px] border border-[#E5D3B8] bg-gradient-to-br from-[#FBF4E8] via-[#F2E4CE] to-[#DFC8A6] p-[5px] shadow-[18px_16px_42px_-16px_rgba(92,62,28,0.28),inset_2px_2px_0_rgba(255,255,255,0.85)] sm:p-[7px] lg:p-[10px] xl:p-[13px]">
          {/* Recessed inner shadow step */}
          <div className="relative h-full w-full rounded-t-[999px] border-[1.5px] border-[#C9A263]/85 bg-[#E6CFA9] p-[2px] shadow-[inset_4px_6px_16px_rgba(102,70,30,0.2)] sm:border-[2px]">
            {/* Translucent reeded/fluted glass panel */}
            <div className="fluted-glass-panel relative h-full w-full overflow-hidden rounded-t-[999px]">
              {/* Diagonal warm golden-hour sheen across flutes */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255, 246, 222, 0.65) 0%, rgba(255, 246, 222, 0.08) 48%, rgba(164, 126, 74, 0.18) 100%)",
                }}
              />
            </div>
          </div>
          {/* Grounding stone plinth lip */}
          <div className="absolute -bottom-[6px] -right-[10px] left-0 h-[7px] rounded-r-full bg-gradient-to-r from-[#E0CCA9] via-[#F5EAD7] to-[#CFAF82] shadow-[0_6px_14px_-4px_rgba(92,62,28,0.3)]" />
        </div>
      </div>

      {/* RIGHT Sculpted Sandstone & Fluted-Glass Archway (symmetrical mirror) */}
      <div className="absolute -right-[25px] bottom-14 top-12 w-[48px] sm:-right-9 sm:bottom-12 sm:top-14 sm:w-[76px] lg:-right-11 lg:w-[108px] xl:-right-8 xl:w-[138px]">
        <div className="relative h-full w-full rounded-t-[999px] border border-[#E5D3B8] bg-gradient-to-bl from-[#FBF4E8] via-[#F2E4CE] to-[#DFC8A6] p-[5px] shadow-[-18px_16px_42px_-16px_rgba(92,62,28,0.28),inset_-2px_2px_0_rgba(255,255,255,0.85)] sm:p-[7px] lg:p-[10px] xl:p-[13px]">
          <div className="relative h-full w-full rounded-t-[999px] border-[1.5px] border-[#C9A263]/85 bg-[#E6CFA9] p-[2px] shadow-[inset_-4px_6px_16px_rgba(102,70,30,0.2)] sm:border-[2px]">
            <div className="fluted-glass-panel relative h-full w-full overflow-hidden rounded-t-[999px]">
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(225deg, rgba(255, 246, 222, 0.62) 0%, rgba(255, 246, 222, 0.08) 48%, rgba(164, 126, 74, 0.18) 100%)",
                }}
              />
            </div>
          </div>
          <div className="absolute -bottom-[6px] -left-[10px] right-0 h-[7px] rounded-l-full bg-gradient-to-l from-[#E0CCA9] via-[#F5EAD7] to-[#CFAF82] shadow-[0_6px_14px_-4px_rgba(92,62,28,0.3)]" />
        </div>
      </div>

      {/* Subtle golden seam hairline closing bottom edge into the next section */}
      <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[#C49A55]/40 to-transparent" />
    </div>
  );
}
