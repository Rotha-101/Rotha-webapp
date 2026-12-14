/**
 * Hand-drawn dense architectural cityscape skyline in monochrome black, white,
 * and gray tones with clouds and rising arrows (Light + Dark mode parity).
 * Every building uses a distinct silhouette, roof profile, and facade texture.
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
          {/* Fine diagonal graphite shading for shadow flanks */}
          <pattern
            id="footer-hatch-diag"
            width="4.5"
            height="4.5"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(38)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="4.5"
              stroke="currentColor"
              strokeWidth="0.65"
            />
          </pattern>

          {/* Tight cross-hatch for deeper shaded flanks */}
          <pattern
            id="footer-hatch-cross"
            width="4"
            height="4"
            patternUnits="userSpaceOnUse"
            patternTransform="rotate(28)"
          >
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="4"
              stroke="currentColor"
              strokeWidth="0.6"
            />
            <line
              x1="0"
              y1="0"
              x2="4"
              y2="0"
              stroke="currentColor"
              strokeWidth="0.45"
            />
          </pattern>

          {/* Classical square mullion window grid */}
          <pattern
            id="footer-window-grid"
            width="6"
            height="7"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="3.5"
              x2="6"
              y2="3.5"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="0.4"
            />
            <line
              x1="3"
              y1="0"
              x2="3"
              y2="7"
              stroke="currentColor"
              strokeOpacity="0.45"
              strokeWidth="0.35"
            />
          </pattern>

          {/* Modernist horizontal ribbon glazing bands */}
          <pattern
            id="footer-window-horiz"
            width="10"
            height="6.5"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="2.2"
              x2="10"
              y2="2.2"
              stroke="currentColor"
              strokeOpacity="0.52"
              strokeWidth="0.7"
            />
            <line
              x1="0"
              y1="5.2"
              x2="10"
              y2="5.2"
              stroke="currentColor"
              strokeOpacity="0.32"
              strokeWidth="0.35"
            />
          </pattern>

          {/* Art-Deco vertical fluted ribs */}
          <pattern
            id="footer-window-vert"
            width="4.5"
            height="10"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="2.25"
              y1="0"
              x2="2.25"
              y2="10"
              stroke="currentColor"
              strokeOpacity="0.48"
              strokeWidth="0.55"
            />
          </pattern>

          {/* Brutalist punched square window dots */}
          <pattern
            id="footer-window-dots"
            width="7"
            height="8"
            patternUnits="userSpaceOnUse"
          >
            <rect
              x="2"
              y="2"
              width="2.4"
              height="3.2"
              fill="currentColor"
              fillOpacity="0.34"
            />
          </pattern>
        </defs>

        {/* ------------------------------------------------------------------ */}
        {/* 1. DISTANT HAZY CITY SILHOUETTE (varied flat, bevel, dome, stepped)*/}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-distant">
          {/* Flat stepped block */}
          <polygon points="4,440 4,296 36,296 36,282 58,282 58,440" fill="url(#footer-hatch-diag)" />
          <polyline points="4,296 36,296 36,282 58,282" stroke="currentColor" strokeWidth="0.8" />

          {/* Chamfered single-slope tower */}
          <polygon points="74,440 74,252 138,274 138,440" fill="url(#footer-hatch-diag)" />
          <polyline points="74,252 138,274" stroke="currentColor" strokeWidth="0.85" />

          {/* Flat twin-setback silhouette */}
          <polygon points="154,440 154,288 172,288 172,270 202,270 202,288 218,288 218,440" fill="url(#footer-hatch-diag)" />

          {/* Shallow domed roof */}
          <path d="M246,440 L246,278 Q277,254 308,278 L308,440 Z" fill="url(#footer-hatch-diag)" />
          <path d="M246,278 Q277,254 308,278" stroke="currentColor" strokeWidth="0.8" />

          {/* Tapered trapezoidal silhouette */}
          <polygon points="336,440 344,286 388,286 396,440" fill="url(#footer-hatch-diag)" />

          {/* Reverse bevel cut */}
          <polygon points="424,440 424,322 492,298 492,440" fill="url(#footer-hatch-diag)" />

          {/* Stepped modern block */}
          <polygon points="520,440 520,332 544,332 544,316 584,316 584,440" fill="url(#footer-hatch-diag)" />

          {/* Pointed spire silhouette */}
          <polygon points="614,440 614,334 646,304 678,334 678,440" fill="url(#footer-hatch-diag)" />

          {/* Butterfly V-roof silhouette */}
          <polygon points="710,440 710,330 742,344 776,326 776,440" fill="url(#footer-hatch-diag)" />

          {/* Flat rectangular monolith */}
          <polygon points="804,440 804,310 872,310 872,440" fill="url(#footer-hatch-diag)" />

          {/* Arch-topped monument */}
          <path d="M902,440 L902,300 Q935,274 968,300 L968,440 Z" fill="url(#footer-hatch-diag)" />

          {/* Setback Deco spire */}
          <polygon points="996,440 996,294 1014,294 1014,268 1044,268 1044,294 1062,294 1062,440" fill="url(#footer-hatch-diag)" />

          {/* Curved wave silhouette */}
          <path d="M1162,440 L1162,292 C1184,274 1208,302 1230,282 L1230,440 Z" fill="url(#footer-hatch-diag)" />

          {/* Tall bevelled highrise */}
          <polygon points="1270,440 1270,256 1340,276 1340,440" fill="url(#footer-hatch-diag)" />

          {/* Stepped industrial shed */}
          <polygon points="1364,440 1364,296 1386,280 1386,296 1408,280 1408,296 1432,296 1432,440" fill="url(#footer-hatch-diag)" />
        </g>

        {/* ------------------------------------------------------------------ */}
        {/* 2. PUFFY DOODLE CLOUDS + SCRIBBLE SHADING + FLOATING CIRCLES       */}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-clouds" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M54 96 C41 94 35 81 43 70 C41 58 55 46 68 52 C76 40 97 43 99 60 C112 58 122 71 114 84 C120 94 107 104 96 100 C86 105 66 104 54 96 Z"
            strokeWidth="1.2"
          />
          <path d="M51 91 L59 85 L56 94 L67 85 L65 95 L77 86 L75 95 L87 86 L85 94 L95 87" strokeWidth="0.85" />

          <path
            d="M148 52 C140 50 138 41 144 36 C148 29 160 29 166 35 C175 34 181 44 174 51 C167 56 155 56 148 52 Z"
            strokeWidth="1"
          />
          <path d="M148 48 L154 43 L153 49 L161 43 L160 49 L167 44" strokeWidth="0.7" />
          <circle cx="204" cy="76" r="10" strokeWidth="1" />

          <path
            d="M238 158 C225 156 220 143 228 133 C225 120 240 109 253 115 C262 102 284 107 286 123 C300 123 308 138 299 151 C289 160 254 161 238 158 Z"
            strokeWidth="1.05"
          />

          <path
            d="M472 224 C459 222 453 209 461 199 C459 186 474 176 487 183 C496 171 516 176 518 193 C531 193 539 206 530 218 C521 226 488 227 472 224 Z"
            strokeWidth="1.05"
          />
          <path d="M469 218 L478 211 L476 220 L487 212 L485 220 L496 212" strokeWidth="0.75" />

          <path
            d="M842 152 C832 150 828 140 834 132 C832 122 844 114 854 119 C862 110 878 114 880 127 C890 127 896 138 889 147 C882 154 855 155 842 152 Z"
            strokeWidth="0.95"
          />
          <circle cx="914" cy="126" r="6.5" strokeWidth="0.9" />

          <path
            d="M1132 110 C1121 108 1116 97 1123 88 C1121 77 1134 68 1146 74 C1155 64 1173 69 1175 83 C1186 83 1192 94 1184 104 C1176 111 1145 112 1132 110 Z"
            strokeWidth="1"
          />
          <circle cx="1096" cy="84" r="6" strokeWidth="0.85" />
        </g>

        {/* ------------------------------------------------------------------ */}
        {/* 3. RISING SKETCH ARROWS + CURVED TRAJECTORY ARCS                   */}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-arrows" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          <line x1="94" y1="304" x2="94" y2="218" strokeWidth="0.95" />
          <polyline points="90,225 94,217 98,225" strokeWidth="0.95" />

          <line x1="232" y1="274" x2="232" y2="178" strokeWidth="1" />
          <polygon points="232,174 229,183 235,183" fill="currentColor" fillOpacity="0.35" strokeWidth="0.85" />

          <line x1="330" y1="302" x2="330" y2="206" strokeWidth="0.95" />
          <polyline points="326,213 330,205 334,213" strokeWidth="0.95" />

          <line x1="418" y1="322" x2="418" y2="224" strokeWidth="1" />
          <polygon points="418,220 415,229 421,229" fill="currentColor" fillOpacity="0.32" strokeWidth="0.85" />

          <line x1="604" y1="348" x2="604" y2="254" strokeWidth="0.95" />
          <polygon points="604,250 601,259 607,259" fill="currentColor" fillOpacity="0.32" strokeWidth="0.8" />

          <line x1="896" y1="320" x2="896" y2="232" strokeWidth="0.95" />
          <polyline points="892,239 896,231 900,239" strokeWidth="0.95" />

          <line x1="466" y1="354" x2="548" y2="266" strokeWidth="1.05" />
          <polyline points="540,267 549,265 546,274" strokeWidth="1.05" />

          <line x1="726" y1="360" x2="836" y2="256" strokeWidth="1.1" />
          <polygon points="839,253 830,257 835,262" fill="currentColor" fillOpacity="0.35" strokeWidth="0.9" />

          <line x1="1008" y1="304" x2="1096" y2="228" strokeWidth="1.05" />
          <polyline points="1088,229 1097,227 1094,236" strokeWidth="1.05" />

          <path d="M510 340 C542 222 658 148 836 186" strokeWidth="1" />
          <polygon points="840,187 832,181 831,189" fill="currentColor" fillOpacity="0.3" strokeWidth="0.85" />

          <path d="M622 362 C658 260 768 206 914 238" strokeWidth="1" />
          <polyline points="906,233 915,238 905,241" strokeWidth="1" />

          <path d="M792 366 C856 276 966 226 1094 256" strokeWidth="0.95" />
          <polyline points="1086,250 1095,256 1085,259" strokeWidth="0.95" />
        </g>

        {/* ------------------------------------------------------------------ */}
        {/* 4. ARCHITECTURALLY DIVERSE MONOCHROME SKYLINE                      */}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-buildings" strokeLinecap="round" strokeLinejoin="round">
          {/* B1: Sawtooth North-Light Industrial Factory (x=4..64) */}
          <g className="footer-bldg-mist">
            <polygon points="4,440 4,344 18,326 18,344 34,326 34,344 50,326 50,440" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <polygon points="4,440 4,344 18,326 18,344 34,326 34,344 50,326 50,440" className="bldg-wash" />
            <polygon points="50,440 50,326 64,334 64,440" className="bldg-flank" />
            <polygon points="50,440 50,326 64,334 64,440" fill="url(#footer-hatch-diag)" />
            <rect x="10" y="356" width="32" height="68" fill="url(#footer-window-horiz)" stroke="currentColor" strokeWidth="0.6" />
            <polyline points="4,440 4,344 18,326 18,344 34,326 34,344 50,326 64,334 64,440" stroke="currentColor" strokeWidth="1.15" />
            {/* Smokestack flue */}
            <rect x="40" y="302" width="5" height="24" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="0.9" />
          </g>

          {/* B2: Art-Deco 3-Tier Setback Ziggurat Tower (x=60..124) */}
          <g className="footer-bldg-paper">
            <polygon points="62,440 62,312 74,312 74,282 86,282 86,258 106,258 106,282 118,282 118,312 126,312 126,440" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <polygon points="62,440 62,312 74,312 74,282 86,282 86,258 106,258 106,282 118,282 118,312 126,312 126,440" className="bldg-wash" />
            <polygon points="74,440 74,282 106,258 106,440" fill="url(#footer-window-vert)" />
            <polygon points="106,440 106,258 118,282 126,312 126,440" className="bldg-flank" />
            <polygon points="106,440 106,282 118,282 126,312 126,440" fill="url(#footer-hatch-cross)" />
            <polyline points="62,440 62,312 74,312 74,282 86,282 86,258 106,258 106,282 118,282 118,312 126,312 126,440" stroke="currentColor" strokeWidth="1.2" />
            <line x1="96" y1="258" x2="96" y2="232" stroke="currentColor" strokeWidth="1" />
          </g>

          {/* B3: Barrel-Vault Arched Cultural Pavilion (x=122..178) */}
          <g className="footer-bldg-charcoal">
            <path d="M122,440 L122,358 Q149,330 176,358 L176,440 Z" fill="var(--footer-sketch-paper)" fillOpacity="0.92" />
            <path d="M122,440 L122,358 Q149,330 176,358 L176,440 Z" className="bldg-wash" />
            <path d="M149,344 Q165,346 176,358 L176,440 L149,440 Z" className="bldg-flank" />
            <path d="M149,344 Q165,346 176,358 L176,440 L149,440 Z" fill="url(#footer-hatch-diag)" />
            <path d="M122,358 Q149,330 176,358" stroke="currentColor" strokeWidth="1.25" />
            <line x1="122" y1="358" x2="176" y2="358" stroke="currentColor" strokeWidth="0.95" />
            {/* Arched colonnade bays */}
            <path d="M128,440 L128,392 Q134,382 140,392 L140,440" stroke="currentColor" strokeWidth="0.9" />
            <path d="M143,440 L143,392 Q149,382 155,392 L155,440" stroke="currentColor" strokeWidth="0.9" />
            <path d="M158,440 L158,392 Q164,382 170,392 L170,440" stroke="currentColor" strokeWidth="0.9" />
            <line x1="122" y1="358" x2="122" y2="440" stroke="currentColor" strokeWidth="1.05" />
            <line x1="176" y1="358" x2="176" y2="440" stroke="currentColor" strokeWidth="1.05" />
          </g>

          {/* B4: Flat-Roof Brutalist Concrete Monolith w/ Rooftop Penthouse & Dots (x=172..232) */}
          <g className="footer-bldg-ash">
            <rect x="174" y="298" width="44" height="142" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <rect x="174" y="298" width="44" height="142" className="bldg-wash" />
            <rect x="174" y="298" width="44" height="142" fill="url(#footer-window-dots)" />
            <polygon points="218,440 218,298 232,308 232,440" className="bldg-flank" />
            <polygon points="218,440 218,298 232,308 232,440" fill="url(#footer-hatch-cross)" />
            {/* Heavy projecting cornice slab */}
            <rect x="170" y="292" width="52" height="7" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="1.15" />
            {/* Rooftop mechanical penthouse */}
            <rect x="186" y="276" width="22" height="16" className="bldg-flank" stroke="currentColor" strokeWidth="1" />
            <line x1="174" y1="298" x2="174" y2="440" stroke="currentColor" strokeWidth="1.15" />
            <line x1="218" y1="298" x2="218" y2="440" stroke="currentColor" strokeWidth="1.2" />
            <line x1="232" y1="308" x2="232" y2="440" stroke="currentColor" strokeWidth="1" />
          </g>

          {/* B5: Diagonal Bevelled-Crown Diagrid High-Rise (x=228..294) */}
          <g className="footer-bldg-paper">
            <polygon points="228,440 228,272 276,304 276,440" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <polygon points="228,440 228,272 276,304 276,440" className="bldg-wash" />
            <polygon points="276,440 276,304 294,316 294,440" className="bldg-flank" />
            <polygon points="276,440 276,304 294,316 294,440" fill="url(#footer-hatch-diag)" />
            {/* Structural X-diagrid facade */}
            <g stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.65">
              <line x1="228" y1="296" x2="276" y2="338" />
              <line x1="276" y1="304" x2="228" y2="346" />
              <line x1="228" y1="346" x2="276" y2="388" />
              <line x1="276" y1="346" x2="228" y2="388" />
              <line x1="228" y1="388" x2="276" y2="430" />
              <line x1="276" y1="388" x2="228" y2="430" />
            </g>
            <polygon points="228,440 228,272 276,304 294,316 294,440" stroke="currentColor" strokeWidth="1.2" />
            <line x1="276" y1="304" x2="276" y2="440" stroke="currentColor" strokeWidth="1.15" />
          </g>

          {/* B6: Narrow Mansard Heritage Rowhouse w/ Twin Dormers (x=292..346) */}
          <g className="footer-bldg-graphite">
            <polygon points="292,440 292,356 300,334 334,334 342,356 342,440" fill="var(--footer-sketch-paper)" fillOpacity="0.92" />
            <polygon points="292,440 292,356 342,356 342,440" className="bldg-wash" />
            <polygon points="300,334 334,334 342,356 292,356" fill="url(#footer-hatch-cross)" stroke="currentColor" strokeWidth="1.1" />
            {/* Dormers */}
            <rect x="303" y="339" width="8" height="12" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="0.9" />
            <rect x="323" y="339" width="8" height="12" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="0.9" />
            {/* Stacked arched heritage windows */}
            <path d="M300,394 L300,372 Q305,366 310,372 L310,394 Z" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="0.85" />
            <path d="M322,394 L322,372 Q327,366 332,372 L332,394 Z" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="0.85" />
            <line x1="292" y1="356" x2="292" y2="440" stroke="currentColor" strokeWidth="1.1" />
            <line x1="342" y1="356" x2="342" y2="440" stroke="currentColor" strokeWidth="1.1" />
          </g>

          {/* B7: Cylindrical Curved-Glass Drum Tower w/ Elliptical Crown (x=344..406) */}
          <g className="footer-bldg-mist">
            <path d="M346,440 L346,312 C356,304 390,304 400,312 L400,440 Z" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <path d="M346,440 L346,312 C356,304 390,304 400,312 L400,440 Z" className="bldg-wash" />
            <path d="M376,308 C388,308 396,310 400,312 L400,440 L376,440 Z" className="bldg-flank" />
            <path d="M376,308 C388,308 396,310 400,312 L400,440 L376,440 Z" fill="url(#footer-hatch-diag)" />
            <ellipse cx="373" cy="312" rx="27" ry="7" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="1.15" />
            {/* Curved horizontal floor ribbons */}
            <g stroke="currentColor" strokeOpacity="0.48" strokeWidth="0.7">
              <path d="M346,332 Q373,340 400,332" />
              <path d="M346,350 Q373,358 400,350" />
              <path d="M346,368 Q373,376 400,368" />
              <path d="M346,386 Q373,394 400,386" />
              <path d="M346,404 Q373,412 400,404" />
              <path d="M346,422 Q373,430 400,422" />
            </g>
            <line x1="346" y1="312" x2="346" y2="440" stroke="currentColor" strokeWidth="1.1" />
            <line x1="400" y1="312" x2="400" y2="440" stroke="currentColor" strokeWidth="1.1" />
          </g>

          {/* B8: Crow-Stepped Gable Historic Guildhall (x=402..458) */}
          <g className="footer-bldg-charcoal">
            <polygon
              points="404,440 404,370 412,370 412,358 420,358 420,346 436,346 436,358 444,358 444,370 452,370 452,440"
              fill="var(--footer-sketch-paper)"
              fillOpacity="0.92"
            />
            <polygon
              points="404,440 404,370 412,370 412,358 420,358 420,346 436,346 436,358 444,358 444,370 452,370 452,440"
              className="bldg-wash"
            />
            <polygon points="436,440 436,346 452,370 452,440" fill="url(#footer-hatch-cross)" />
            <polyline
              points="404,440 404,370 412,370 412,358 420,358 420,346 436,346 436,358 444,358 444,370 452,370 452,440"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <line x1="428" y1="346" x2="428" y2="332" stroke="currentColor" strokeWidth="0.95" />
            <rect x="418" y="382" width="6" height="24" stroke="currentColor" strokeWidth="0.75" />
            <rect x="430" y="382" width="6" height="24" stroke="currentColor" strokeWidth="0.75" />
          </g>

          {/* B9: Cantilevered Floating-Wing Modernist Office w/ Pilotis Columns (x=456..518) */}
          <g className="footer-bldg-paper">
            <rect x="464" y="336" width="46" height="68" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <rect x="464" y="336" width="46" height="68" className="bldg-wash" />
            <rect x="464" y="336" width="46" height="68" fill="url(#footer-window-horiz)" />
            {/* Floating overhang wing roof */}
            <polygon points="454,336 462,326 516,326 520,336" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="1.15" />
            {/* Ground floor stilt pilotis columns */}
            <rect x="466" y="404" width="42" height="36" fill="url(#footer-hatch-diag)" />
            <line x1="468" y1="404" x2="468" y2="440" stroke="currentColor" strokeWidth="1.2" />
            <line x1="482" y1="404" x2="482" y2="440" stroke="currentColor" strokeWidth="1.2" />
            <line x1="496" y1="404" x2="496" y2="440" stroke="currentColor" strokeWidth="1.2" />
            <line x1="508" y1="404" x2="508" y2="440" stroke="currentColor" strokeWidth="1.2" />
            <rect x="464" y="336" width="46" height="68" stroke="currentColor" strokeWidth="1.1" />
          </g>

          {/* B10: Observatory Geodesic Dome Drum Pavilion (x=518..576) */}
          <g className="footer-bldg-ash">
            {/* Drum */}
            <rect x="522" y="376" width="48" height="64" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <rect x="522" y="376" width="48" height="64" className="bldg-wash" />
            <rect x="522" y="376" width="48" height="64" fill="url(#footer-window-vert)" />
            {/* Dome */}
            <path d="M524,376 A22,22 0 0,1 568,376 Z" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="1.15" />
            <path d="M546,354 A22,22 0 0,1 568,376 Z" fill="url(#footer-hatch-diag)" />
            <line x1="546" y1="354" x2="546" y2="376" stroke="currentColor" strokeWidth="0.7" />
            <line x1="534" y1="358" x2="536" y2="376" stroke="currentColor" strokeWidth="0.65" />
            <line x1="558" y1="358" x2="556" y2="376" stroke="currentColor" strokeWidth="0.65" />
            <line x1="546" y1="354" x2="546" y2="342" stroke="currentColor" strokeWidth="0.9" />
            <rect x="522" y="376" width="48" height="64" stroke="currentColor" strokeWidth="1.05" />
          </g>

          {/* B11: Tapered Hourglass Observation & Telecom Tower (x=578..630) */}
          <g className="footer-bldg-graphite">
            {/* Tapered swept concrete legs */}
            <path d="M582,440 Q598,370 598,334 L610,334 Q610,370 626,440 Z" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <path d="M582,440 Q598,370 598,334 L610,334 Q610,370 626,440 Z" className="bldg-wash" />
            <path d="M582,440 Q598,370 598,334" stroke="currentColor" strokeWidth="1.15" />
            <path d="M626,440 Q610,370 610,334" stroke="currentColor" strokeWidth="1.15" />
            {/* Cross-brace ticks inside shaft */}
            <line x1="590" y1="414" x2="618" y2="414" stroke="currentColor" strokeWidth="0.7" />
            <line x1="594" y1="392" x2="614" y2="392" stroke="currentColor" strokeWidth="0.7" />
            <line x1="596" y1="370" x2="612" y2="370" stroke="currentColor" strokeWidth="0.7" />
            {/* Flying-saucer observation disc */}
            <polygon points="584,326 624,326 618,336 590,336" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="1.1" />
            <rect x="590" y="318" width="28" height="8" fill="url(#footer-hatch-cross)" stroke="currentColor" strokeWidth="0.95" />
            <line x1="604" y1="318" x2="604" y2="274" stroke="currentColor" strokeWidth="1.1" />
            <circle cx="604" cy="296" r="2.5" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="0.8" />
          </g>

          {/* B12: Butterfly V-Roof Asymmetric Studio Block (x=632..690) */}
          <g className="footer-bldg-mist">
            <polygon points="634,440 634,344 656,362 688,336 688,440" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <polygon points="634,440 634,344 656,362 688,336 688,440" className="bldg-wash" />
            <polygon points="656,440 656,362 688,336 688,440" fill="url(#footer-hatch-diag)" />
            <polygon points="634,440 634,344 656,362 656,440" fill="url(#footer-window-horiz)" />
            <polyline points="632,342 656,362 690,334" stroke="currentColor" strokeWidth="1.25" />
            <line x1="634" y1="344" x2="634" y2="440" stroke="currentColor" strokeWidth="1.05" />
            <line x1="656" y1="362" x2="656" y2="440" stroke="currentColor" strokeWidth="1" />
            <line x1="688" y1="336" x2="688" y2="440" stroke="currentColor" strokeWidth="1.1" />
          </g>

          {/* B13: Heritage Swept-Eave Tiered Pavilion (x=692..756) */}
          <g className="footer-bldg-paper">
            <rect x="700" y="366" width="46" height="74" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <rect x="700" y="366" width="46" height="74" className="bldg-wash" />
            <rect x="700" y="366" width="46" height="74" fill="url(#footer-window-grid)" />
            {/* Lower curved swept eave */}
            <path d="M690,366 Q723,356 756,366 L746,352 Q723,344 700,352 Z" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="1.15" />
            {/* Upper curved crown */}
            <path d="M698,350 Q723,328 748,350 Z" fill="url(#footer-hatch-cross)" stroke="currentColor" strokeWidth="1.1" />
            <line x1="723" y1="334" x2="723" y2="316" stroke="currentColor" strokeWidth="1.05" />
            <rect x="700" y="366" width="46" height="74" stroke="currentColor" strokeWidth="1" />
          </g>

          {/* B14: Classic Campanile Clock Tower w/ Pyramid Roof & Dial (x=758..808) */}
          <g className="footer-bldg-charcoal">
            <rect x="762" y="338" width="32" height="102" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <rect x="762" y="338" width="32" height="102" className="bldg-wash" />
            <polygon points="794,440 794,338 806,346 806,440" className="bldg-flank" />
            <polygon points="794,440 794,338 806,346 806,440" fill="url(#footer-hatch-cross)" />
            {/* Steep pyramid belfry spire */}
            <polygon points="760,338 778,302 796,338" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="1.15" />
            <polygon points="778,302 796,338 806,346 794,338" fill="url(#footer-hatch-diag)" stroke="currentColor" strokeWidth="0.95" />
            {/* Clock dial face */}
            <circle cx="778" cy="358" r="8.5" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="1.05" />
            <polyline points="778,353 778,358 782,360" stroke="currentColor" strokeWidth="0.85" />
            <rect x="762" y="338" width="32" height="102" stroke="currentColor" strokeWidth="1.1" />
          </g>

          {/* B15: Flat-Top Diagrid Glass Finance Block (x=810..872) */}
          <g className="footer-bldg-ash">
            <rect x="812" y="314" width="44" height="126" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <rect x="812" y="314" width="44" height="126" className="bldg-wash" />
            <polygon points="856,440 856,314 870,324 870,440" className="bldg-flank" />
            <polygon points="856,440 856,314 870,324 870,440" fill="url(#footer-hatch-diag)" />
            {/* Horizontal + Diamond X-lattice */}
            <line x1="812" y1="356" x2="856" y2="356" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.7" />
            <line x1="812" y1="398" x2="856" y2="398" stroke="currentColor" strokeOpacity="0.45" strokeWidth="0.7" />
            <polyline points="812,314 856,356 812,398 856,440" stroke="currentColor" strokeOpacity="0.5" strokeWidth="0.75" />
            <polyline points="856,314 812,356 856,398 812,440" stroke="currentColor" strokeOpacity="0.5" strokeWidth="0.75" />
            <rect x="822" y="302" width="24" height="12" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="0.95" />
            <rect x="812" y="314" width="44" height="126" stroke="currentColor" strokeWidth="1.15" />
          </g>

          {/* B16: Slanted Trapezoid Obelisk Block w/ Punched Windows (x=874..936) */}
          <g className="footer-bldg-mist">
            <polygon points="874,440 886,334 922,334 934,440" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <polygon points="874,440 886,334 922,334 934,440" className="bldg-wash" />
            <polygon points="884,440 890,342 918,342 924,440" fill="url(#footer-window-dots)" />
            <polygon points="874,440 886,334 922,334 934,440" stroke="currentColor" strokeWidth="1.15" />
            <line x1="886" y1="334" x2="922" y2="334" stroke="currentColor" strokeWidth="1.4" />
          </g>

          {/* B17: Clerestory Industrial Loft w/ Stilted Water Tower (x=936..1002) */}
          <g className="footer-bldg-graphite">
            <rect x="938" y="352" width="54" height="88" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <rect x="938" y="352" width="54" height="88" className="bldg-wash" />
            <rect x="938" y="352" width="54" height="88" fill="url(#footer-window-grid)" />
            {/* Clerestory monitor */}
            <rect x="946" y="338" width="24" height="14" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="0.95" />
            {/* Stilted cylindrical rooftop water tank */}
            <line x1="974" y1="352" x2="978" y2="330" stroke="currentColor" strokeWidth="0.9" />
            <line x1="988" y1="352" x2="984" y2="330" stroke="currentColor" strokeWidth="0.9" />
            <line x1="975" y1="344" x2="986" y2="336" stroke="currentColor" strokeWidth="0.65" />
            <rect x="974" y="314" width="14" height="16" fill="var(--footer-sketch-paper)" stroke="currentColor" strokeWidth="0.95" />
            <polygon points="972,314 981,306 990,314" fill="url(#footer-hatch-diag)" stroke="currentColor" strokeWidth="0.9" />
            <rect x="938" y="352" width="54" height="88" stroke="currentColor" strokeWidth="1.1" />
          </g>

          {/* --- Architectural Wireframe Concept District (x=1004..1200) --- */}
          {/* Wireframe 1: Multi-setback curved atrium drafting wireframe */}
          <g className="footer-sketch-wireframe footer-bldg-charcoal" stroke="currentColor">
            <polyline points="1016,440 1016,328 1076,304 1076,440" strokeWidth="1.05" />
            <path d="M1076,304 Q1106,294 1116,326 L1116,440" strokeWidth="1" />
            <polyline points="1032,320 1032,270 1076,254 1094,268 1094,306" strokeWidth="0.95" />
            <polyline points="1048,264 1048,240 1076,232 1084,240 1084,260" strokeWidth="0.85" />
            {/* Drafting perspective construction hairlines */}
            <line x1="996" y1="336" x2="1152" y2="274" strokeWidth="0.75" />
            <line x1="1012" y1="278" x2="1132" y2="236" strokeWidth="0.7" />
            <line x1="1076" y1="216" x2="1076" y2="314" strokeWidth="0.75" />
            <line x1="1018" y1="364" x2="1166" y2="344" strokeWidth="0.7" />
          </g>

          {/* Wireframe 2: Open truss gantry crane + skeleton bay */}
          <g className="footer-sketch-wireframe footer-bldg-ash" stroke="currentColor">
            <rect x="1130" y="346" width="54" height="94" strokeWidth="0.9" />
            <line x1="1130" y1="376" x2="1184" y2="346" strokeWidth="0.65" />
            <line x1="1130" y1="346" x2="1184" y2="376" strokeWidth="0.65" />
            <line x1="1130" y1="408" x2="1184" y2="376" strokeWidth="0.65" />
            <line x1="1157" y1="322" x2="1157" y2="346" strokeWidth="0.8" />
            <line x1="1116" y1="322" x2="1194" y2="322" strokeWidth="0.8" />
          </g>

          {/* B18: Inverted Cantilever Brutalist Overhang on V-Struts (x=1194..1262) */}
          <g className="footer-bldg-paper">
            <rect x="1206" y="376" width="38" height="64" fill="var(--footer-sketch-paper)" fillOpacity="0.94" stroke="currentColor" strokeWidth="1" />
            <rect x="1206" y="376" width="38" height="64" fill="url(#footer-hatch-cross)" />
            {/* Wider overhanging upper volume */}
            <rect x="1194" y="302" width="58" height="74" fill="var(--footer-sketch-paper)" fillOpacity="0.96" stroke="currentColor" strokeWidth="1.2" />
            <rect x="1194" y="302" width="58" height="74" fill="url(#footer-window-horiz)" />
            {/* Diagonal concrete struts */}
            <line x1="1206" y1="402" x2="1194" y2="376" stroke="currentColor" strokeWidth="1.2" />
            <line x1="1244" y1="402" x2="1254" y2="376" stroke="currentColor" strokeWidth="1.2" />
          </g>

          {/* B19: Tapered Tall Crown Fin Skyscraper (x=1262..1332) */}
          <g className="footer-bldg-graphite">
            <polygon points="1264,440 1264,296 1272,296 1272,262 1296,246 1318,262 1318,296 1326,296 1326,440" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <polygon points="1264,440 1264,296 1272,296 1272,262 1296,246 1318,262 1318,296 1326,296 1326,440" className="bldg-wash" />
            <polygon points="1272,440 1272,262 1296,246 1296,440" fill="url(#footer-window-vert)" />
            <polygon points="1296,440 1296,246 1318,262 1326,296 1326,440" className="bldg-flank" />
            <polygon points="1296,440 1296,246 1318,262 1326,296 1326,440" fill="url(#footer-hatch-cross)" />
            {/* Sky-lobby horizontal shadow notch */}
            <rect x="1264" y="346" width="62" height="6" fill="currentColor" fillOpacity="0.35" />
            <polyline points="1264,440 1264,296 1272,296 1272,262 1296,246 1318,262 1318,296 1326,296 1326,440" stroke="currentColor" strokeWidth="1.25" />
            <line x1="1292" y1="248" x2="1292" y2="218" stroke="currentColor" strokeWidth="1" />
            <line x1="1300" y1="248" x2="1300" y2="226" stroke="currentColor" strokeWidth="0.85" />
          </g>

          {/* B20: Undulating Wave-Roof Cultural Hall (x=1330..1390) */}
          <g className="footer-bldg-mist">
            <path d="M1330,440 L1330,334 C1344,314 1362,344 1378,322 L1390,332 L1390,440 Z" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <path d="M1330,440 L1330,334 C1344,314 1362,344 1378,322 L1390,332 L1390,440 Z" className="bldg-wash" />
            <path d="M1330,334 C1344,314 1362,344 1378,322" stroke="currentColor" strokeWidth="1.3" />
            <rect x="1336" y="348" width="46" height="80" fill="url(#footer-window-grid)" />
            <line x1="1330" y1="334" x2="1330" y2="440" stroke="currentColor" strokeWidth="1.05" />
            <line x1="1390" y1="332" x2="1390" y2="440" stroke="currentColor" strokeWidth="1.05" />
          </g>

          {/* B21: Stepped Balcony Apartment Tower w/ Rooftop Pergola (x=1392..1444) */}
          <g className="footer-bldg-charcoal">
            <rect x="1394" y="336" width="46" height="104" fill="var(--footer-sketch-paper)" fillOpacity="0.94" />
            <rect x="1394" y="336" width="46" height="104" className="bldg-wash" />
            {/* Projecting balcony slabs */}
            <line x1="1390" y1="358" x2="1440" y2="358" stroke="currentColor" strokeWidth="1.4" />
            <line x1="1390" y1="382" x2="1440" y2="382" stroke="currentColor" strokeWidth="1.4" />
            <line x1="1390" y1="406" x2="1440" y2="406" stroke="currentColor" strokeWidth="1.4" />
            <line x1="1390" y1="428" x2="1440" y2="428" stroke="currentColor" strokeWidth="1.4" />
            {/* Rooftop trellis overhang */}
            <line x1="1398" y1="324" x2="1398" y2="336" stroke="currentColor" strokeWidth="1" />
            <line x1="1434" y1="324" x2="1434" y2="336" stroke="currentColor" strokeWidth="1" />
            <line x1="1392" y1="324" x2="1442" y2="324" stroke="currentColor" strokeWidth="1.2" />
            <rect x="1394" y="336" width="46" height="104" stroke="currentColor" strokeWidth="1.1" />
          </g>

          {/* Ground baseline double sketch stroke */}
          <line x1="0" y1="438" x2="1440" y2="438" stroke="currentColor" strokeWidth="1.1" />
        </g>
      </svg>

      {/* Soft paper readability veil fading behind footer text columns */}
      <div className="footer-sketch-veil" />
    </div>
  );
}
