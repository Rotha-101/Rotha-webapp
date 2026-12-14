/**
 * Hand-drawn architectural skyline, puffy clouds, and rising sketch arrows
 * decorating the public footer backdrop (Light + Dark theme aware via CSS vars).
 */
export function FooterSketchBackdrop() {
  return (
    <div aria-hidden="true" className="footer-sketch-layer">
      <svg
        viewBox="0 0 1440 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMax slice"
        className="footer-sketch-svg"
      >
        <defs>
          {/* Diagonal graphite shading for building shadow faces */}
          <pattern
            id="footer-hatch-diag"
            width="6"
            height="6"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(38)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="6"
              stroke="currentColor"
              strokeWidth="0.8"
            />
          </pattern>

          {/* Tight cross-hatch for deeper shadowed building flanks */}
          <pattern
            id="footer-hatch-cross"
            width="5"
            height="5"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(28)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="5"
              stroke="currentColor"
              strokeWidth="0.75"
            />
            <line
              x1="0"
              y1="0"
              x2="5"
              y2="0"
              stroke="currentColor"
              strokeWidth="0.55"
            />
          </pattern>

          {/* Architectural façade window grid pattern */}
          <pattern
            id="footer-window-grid"
            width="9"
            height="11"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="5.5"
              x2="9"
              y2="5.5"
              stroke="currentColor"
              strokeOpacity="0.52"
              strokeWidth="0.45"
            />
            <line
              x1="4.5"
              y1="0"
              x2="4.5"
              y2="11"
              stroke="currentColor"
              strokeOpacity="0.52"
              strokeWidth="0.4"
            />
          </pattern>
        </defs>

        {/* ------------------------------------------------------------------ */}
        {/* 1. BACKGROUND HAZY SILHOUETTE TOWERS (softest sketch layer)        */}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-distant">
          {/* Far-left faint towers */}
          <polygon points="10,440 10,205 68,188 104,204 104,440" fill="url(#footer-hatch-diag)" />
          <polyline points="8,206 68,188 106,205" stroke="currentColor" strokeWidth="1" />
          <line x1="68" y1="188" x2="68" y2="440" stroke="currentColor" strokeWidth="0.85" />

          {/* Left-mid high-rise behind foreground cluster */}
          <polygon points="150,440 150,152 212,135 248,154 248,440" fill="url(#footer-hatch-diag)" />
          <polyline points="148,153 212,135 250,155" stroke="currentColor" strokeWidth="1" />
          <line x1="212" y1="135" x2="212" y2="440" stroke="currentColor" strokeWidth="0.9" />

          {/* Center-left stepping slabs (subtle under col 2) */}
          <polygon points="365,440 365,246 415,232 454,248 454,440" fill="url(#footer-hatch-diag)" />
          <polyline points="363,247 415,232 456,249" stroke="currentColor" strokeWidth="0.9" />

          {/* Center-low horizon blocks (under col 2 & col 3) */}
          <polygon points="490,440 490,322 544,310 582,324 582,440" fill="url(#footer-hatch-diag)" />
          <polygon points="622,440 622,298 672,286 710,300 710,440" fill="url(#footer-window-grid)" />
          <polygon points="738,440 738,318 796,306 832,320 832,440" fill="url(#footer-hatch-diag)" />

          {/* Center-right distant spires */}
          <polygon points="880,440 880,256 932,240 968,256 968,440" fill="url(#footer-hatch-diag)" />
          <polyline points="878,257 932,240 970,257" stroke="currentColor" strokeWidth="0.95" />
          <line x1="932" y1="240" x2="932" y2="440" stroke="currentColor" strokeWidth="0.85" />
        </g>

        {/* ------------------------------------------------------------------ */}
        {/* 2. PUFFY DOODLE CLOUDS + SCRIBBLE SHADING + FLOATING CIRCLES       */}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-clouds" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          {/* Primary puffy cloud (top-left) */}
          <path
            d="M72 86 C56 84 48 68 58 55 C55 40 72 26 88 33 C98 18 124 22 126 42 C142 40 154 56 144 72 C152 84 136 96 122 92 C110 98 86 96 72 86 Z"
            strokeWidth="1.35"
          />
          {/* Inner zig-zag scribble shading inside cloud belly */}
          <path
            d="M68 81 L78 73 L74 84 L88 73 L85 86 L99 74 L97 87 L111 75 L109 86 L122 76 L119 85"
            strokeWidth="0.95"
          />

          {/* Small high cumulus circle + cloud (upper left-center) */}
          <path
            d="M174 36 C165 34 162 24 170 18 C174 10 188 10 194 17 C205 16 212 27 204 36 C196 42 182 42 174 36 Z"
            strokeWidth="1.15"
          />
          <path d="M174 32 L181 26 L180 34 L189 27 L188 34 L196 28" strokeWidth="0.8" />
          <circle cx="232" cy="64" r="12" strokeWidth="1.1" />

          {/* Translucent mid cloud rising from behind left towers */}
          <path
            d="M236 146 C220 144 214 128 224 116 C220 100 238 86 254 94 C264 78 292 84 294 104 C312 104 322 122 310 138 C298 148 256 150 236 146 Z"
            strokeWidth="1.1"
          />

          {/* Floating sketch cloud over center-right towers */}
          <path
            d="M524 236 C508 234 500 218 510 206 C508 190 526 178 542 186 C554 172 578 178 580 198 C596 198 606 214 594 228 C584 238 544 240 524 236 Z"
            strokeWidth="1.15"
          />
          <path d="M520 228 L532 220 L528 231 L543 221 L540 231 L554 221 L552 230" strokeWidth="0.85" />

          {/* Upper-right faint cloud near wireframe spire */}
          <path
            d="M1118 82 C1106 80 1100 68 1108 58 C1106 46 1120 36 1134 42 C1144 30 1164 36 1166 52 C1178 52 1186 64 1176 76 C1168 84 1132 84 1118 82 Z"
            strokeWidth="1.05"
          />
          <circle cx="1076" cy="54" r="7" strokeWidth="0.95" />
        </g>

        {/* ------------------------------------------------------------------ */}
        {/* 3. RISING SKETCH ARROWS + SWEEPING TRAJECTORY ARCS                 */}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-arrows" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          {/* Vertical rising arrows on left rooftops */}
          <line x1="126" y1="305" x2="126" y2="215" strokeWidth="1.05" />
          <polyline points="122,223 126,214 130,223" strokeWidth="1.05" />

          <line x1="292" y1="220" x2="292" y2="112" strokeWidth="1.1" />
          <polygon points="292,108 288,118 296,118" fill="currentColor" fillOpacity="0.35" strokeWidth="0.9" />

          <line x1="348" y1="255" x2="348" y2="152" strokeWidth="1" />
          <polyline points="344,160 348,151 352,160" strokeWidth="1" />

          <line x1="422" y1="312" x2="422" y2="196" strokeWidth="1.05" />
          <polygon points="422,192 418,202 426,202" fill="currentColor" fillOpacity="0.3" strokeWidth="0.85" />

          {/* Sweeping diagonal rising arrows from foreground buildings */}
          <line x1="478" y1="348" x2="574" y2="256" strokeWidth="1.15" />
          <polyline points="565,257 575,255 572,265" strokeWidth="1.15" />

          <line x1="652" y1="365" x2="778" y2="246" strokeWidth="1.2" />
          <polygon points="781,243 771,247 776,253" fill="currentColor" fillOpacity="0.35" strokeWidth="0.95" />

          {/* Center twin small upward arrows */}
          <line x1="744" y1="316" x2="744" y2="242" strokeWidth="1" />
          <polygon points="744,238 740,247 748,247" fill="currentColor" fillOpacity="0.35" strokeWidth="0.85" />
          <line x1="760" y1="318" x2="760" y2="248" strokeWidth="1" />
          <polygon points="760,244 756,253 764,253" fill="currentColor" fillOpacity="0.35" strokeWidth="0.85" />

          {/* Dramatic curved trajectory arcs across the center-right sky */}
          <path d="M510 356 C535 232 640 128 848 168" strokeWidth="1.05" />
          <polygon points="852,169 843,163 842,172" fill="currentColor" fillOpacity="0.32" strokeWidth="0.9" />

          <path d="M598 370 C622 250 742 184 912 222" strokeWidth="1.1" />
          <polyline points="904,216 914,222 903,225" strokeWidth="1.1" />

          {/* Sweeping arc & arrows on the right side */}
          <path d="M778 386 C836 276 958 212 1102 252" strokeWidth="1.05" />
          <polyline points="1093,245 1104,252 1092,255" strokeWidth="1.05" />

          <line x1="990" y1="290" x2="1085" y2="210" strokeWidth="1.15" />
          <polyline points="1076,211 1086,209 1083,219" strokeWidth="1.15" />
        </g>

        {/* ------------------------------------------------------------------ */}
        {/* 4. FOREGROUND ARCHITECTURAL SKYSCRAPERS (hand-sketched perspective) */}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-buildings" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          {/* Building 1: Tall left perspective tower */}
          <polygon points="28,440 28,266 96,248 96,440" fill="var(--footer-sketch-paper)" fillOpacity="0.82" stroke="none" />
          <polygon points="96,440 96,248 134,264 134,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polygon points="28,440 28,266 96,248 96,440" fill="url(#footer-window-grid)" stroke="none" />
          <polyline points="28,440 28,260 96,248 140,266" strokeWidth="1.35" />
          <line x1="96" y1="242" x2="96" y2="440" strokeWidth="1.35" />
          <line x1="134" y1="264" x2="134" y2="440" strokeWidth="1.15" />
          {/* Rooftop overshoot construction line */}
          <line x1="20" y1="268" x2="104" y2="246" strokeWidth="0.9" />

          {/* Building 2: Overlapping slender left skyscraper */}
          <polygon points="108,440 108,292 162,276 162,440" fill="var(--footer-sketch-paper)" fillOpacity="0.86" stroke="none" />
          <polygon points="162,440 162,276 196,292 196,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="108,440 108,284 162,276 202,295" strokeWidth="1.4" />
          <line x1="162" y1="270" x2="162" y2="440" strokeWidth="1.35" />
          <line x1="196" y1="292" x2="196" y2="440" strokeWidth="1.2" />

          {/* Building 3: Hero Left Glass & Grid Skyscraper (inspired by center-left tower) */}
          <polygon points="204,440 204,196 276,172 276,440" fill="var(--footer-sketch-paper)" fillOpacity="0.9" stroke="none" />
          <polygon points="204,440 204,196 276,172 276,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="276,440 276,172 332,202 332,440" fill="url(#footer-hatch-cross)" stroke="none" />
          {/* Roof setback box */}
          <polygon points="222,190 222,168 270,154 294,166 294,182" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="222,190 222,168 270,154 294,166 294,182" strokeWidth="1.15" />
          <polyline points="198,198 276,172 338,205" strokeWidth="1.55" />
          <line x1="204" y1="190" x2="204" y2="440" strokeWidth="1.45" />
          <line x1="276" y1="164" x2="276" y2="440" strokeWidth="1.55" />
          <line x1="332" y1="202" x2="332" y2="440" strokeWidth="1.35" />
          {/* Architectural perspective floor ribs */}
          <polyline points="204,232 276,208 332,236" strokeWidth="0.95" />
          <polyline points="204,268 276,246 332,272" strokeWidth="0.95" />
          <polyline points="204,306 276,284 332,308" strokeWidth="0.95" />
          <polyline points="204,344 276,322 332,344" strokeWidth="0.9" />

          {/* Building 4: Heavy Cross-Hatched Dark Tower next to it */}
          <polygon points="326,440 326,274 378,256 378,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="378,440 378,256 426,276 426,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="322,275 378,256 430,278" strokeWidth="1.4" />
          <line x1="326" y1="270" x2="326" y2="440" strokeWidth="1.3" />
          <line x1="378" y1="250" x2="378" y2="440" strokeWidth="1.45" />
          <line x1="426" y1="276" x2="426" y2="440" strokeWidth="1.25" />

          {/* Building 5: Low foreground block stepping down */}
          <polygon points="418,440 418,334 472,320 472,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="472,440 472,320 510,336 510,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="415,335 472,320 514,338" strokeWidth="1.3" />
          <line x1="472" y1="316" x2="472" y2="440" strokeWidth="1.25" />
          <line x1="510" y1="336" x2="510" y2="440" strokeWidth="1.15" />

          {/* Center Skyline Rhythm: subtle low blocks so center footer text stays ultra-legible */}
          <polyline points="548,440 548,364 606,352 642,366 642,440" strokeWidth="1.05" />
          <line x1="606" y1="352" x2="606" y2="440" strokeWidth="0.95" />
          <polygon points="606,440 606,352 642,366 642,440" fill="url(#footer-hatch-diag)" stroke="none" />

          <polyline points="722,440 722,348 776,336 814,350 814,440" strokeWidth="1.1" />
          <line x1="776" y1="336" x2="776" y2="440" strokeWidth="1" />
          <polygon points="776,440 776,336 814,350 814,440" fill="url(#footer-hatch-diag)" stroke="none" />

          {/* Building 6: Center-Right Hatched Tower */}
          <polygon points="860,440 860,308 914,292 914,440" fill="var(--footer-sketch-paper)" fillOpacity="0.86" stroke="none" />
          <polygon points="914,440 914,292 958,310 958,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="856,309 914,292 962,312" strokeWidth="1.35" />
          <line x1="860" y1="302" x2="860" y2="440" strokeWidth="1.25" />
          <line x1="914" y1="286" x2="914" y2="440" strokeWidth="1.35" />
          <line x1="958" y1="310" x2="958" y2="440" strokeWidth="1.2" />

          {/* ---------------------------------------------------------------- */}
          {/* 5. RIGHT-SIDE ARCHITECTURAL WIREFRAME TOWER (signature element!) */}
          {/* Matches the open sketchy blueprint skyscraper on the right of    */}
          {/* the reference drawing with extended drafting guidelines.         */}
          {/* ---------------------------------------------------------------- */}
          <g className="footer-sketch-wireframe">
            {/* Wireframe skyscraper skeleton */}
            <polyline points="1030,440 1030,276 1112,248 1112,440" strokeWidth="1.2" />
            <polyline points="1112,248 1172,272 1172,440" strokeWidth="1.15" />
            {/* Stepped upper spire */}
            <polyline points="1052,268 1052,196 1118,176 1118,248" strokeWidth="1.15" />
            <polyline points="1118,176 1152,192 1152,264" strokeWidth="1.05" />
            {/* Crown pinnacle */}
            <polyline points="1076,188 1076,158 1118,146 1136,154 1136,184" strokeWidth="1" />

            {/* Extended drafting guideline overshoots (authentic architectural sketch!) */}
            <line x1="988" y1="292" x2="1220" y2="212" strokeWidth="0.9" />
            <line x1="1008" y1="210" x2="1186" y2="156" strokeWidth="0.85" />
            <line x1="1112" y1="132" x2="1112" y2="256" strokeWidth="0.9" />
            <line x1="1030" y1="322" x2="1235" y2="296" strokeWidth="0.85" />
            <polygon points="1239,295 1230,292 1231,299" fill="currentColor" fillOpacity="0.35" strokeWidth="0.7" />
            <line x1="1084" y1="258" x2="1194" y2="284" strokeWidth="0.8" />
          </g>

          {/* Far-Right Twin Stepped Buildings anchoring the right edge */}
          <polygon points="1212,440 1212,238 1282,216 1282,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="1212,440 1212,238 1282,216 1282,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="1282,440 1282,216 1334,238 1334,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="1206,240 1282,216 1340,240" strokeWidth="1.4" />
          <line x1="1212" y1="230" x2="1212" y2="440" strokeWidth="1.3" />
          <line x1="1282" y1="210" x2="1282" y2="440" strokeWidth="1.4" />
          <line x1="1334" y1="238" x2="1334" y2="440" strokeWidth="1.2" />

          {/* Far-right overlapping Foreground Block */}
          <polygon points="1326,440 1326,304 1388,286 1388,440" fill="var(--footer-sketch-paper)" fillOpacity="0.86" stroke="none" />
          <polygon points="1388,440 1388,286 1432,306 1432,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="1322,305 1388,286 1436,308" strokeWidth="1.35" />
          <line x1="1388" y1="280" x2="1388" y2="440" strokeWidth="1.35" />
          <line x1="1432" y1="306" x2="1432" y2="440" strokeWidth="1.15" />

          {/* Ground baseline double sketch stroke */}
          <line x1="0" y1="438" x2="1440" y2="438" strokeWidth="1.2" />
        </g>
      </svg>

      {/* Soft paper readability veil fading behind footer text columns */}
      <div className="footer-sketch-veil" />
    </div>
  );
}
