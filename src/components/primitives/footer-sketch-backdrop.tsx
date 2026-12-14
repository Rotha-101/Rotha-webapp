/**
 * Hand-drawn dense architectural cityscape skyline, puffy clouds, and rising
 * trajectory arrows decorating the public footer backdrop (Light + Dark parity).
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
          {/* Fine diagonal graphite shading for compact building shadow flanks */}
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

          {/* Tight cross-hatch for deeper shaded building flanks */}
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

          {/* Compact small-scale façade window grid pattern */}
          <pattern
            id="footer-window-grid"
            width="5.5"
            height="7"
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="3.5"
              x2="5.5"
              y2="3.5"
              stroke="currentColor"
              strokeOpacity="0.48"
              strokeWidth="0.38"
            />
            <line
              x1="2.75"
              y1="0"
              x2="2.75"
              y2="7"
              stroke="currentColor"
              strokeOpacity="0.48"
              strokeWidth="0.35"
            />
          </pattern>
        </defs>

        {/* ------------------------------------------------------------------ */}
        {/* 1. DISTANT HAZY CITY SILHOUETTE (15 compact background towers)      */}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-distant">
          <polygon points="4,440 4,292 38,282 58,292 58,440" fill="url(#footer-hatch-diag)" />
          <polyline points="2,293 38,282 60,293" stroke="currentColor" strokeWidth="0.85" />

          <polygon points="74,440 74,264 112,252 138,266 138,440" fill="url(#footer-hatch-diag)" />
          <polyline points="72,265 112,252 140,267" stroke="currentColor" strokeWidth="0.85" />
          <line x1="112" y1="252" x2="112" y2="440" stroke="currentColor" strokeWidth="0.7" />

          <polygon points="154,440 154,284 192,274 218,286 218,440" fill="url(#footer-hatch-diag)" />
          <polygon points="246,440 246,272 284,262 308,274 308,440" fill="url(#footer-hatch-diag)" />
          <polyline points="244,273 284,262 310,275" stroke="currentColor" strokeWidth="0.85" />

          <polygon points="336,440 336,296 372,286 396,298 396,440" fill="url(#footer-hatch-diag)" />
          <polygon points="424,440 424,312 464,302 492,314 492,440" fill="url(#footer-hatch-diag)" />
          <polygon points="520,440 520,336 558,326 584,338 584,440" fill="url(#footer-hatch-diag)" />
          <polygon points="614,440 614,324 652,314 678,326 678,440" fill="url(#footer-hatch-diag)" />
          <polygon points="710,440 710,338 748,328 776,340 776,440" fill="url(#footer-hatch-diag)" />
          <polygon points="804,440 804,318 844,308 872,320 872,440" fill="url(#footer-hatch-diag)" />

          <polygon points="902,440 902,294 940,282 968,296 968,440" fill="url(#footer-hatch-diag)" />
          <polyline points="900,295 940,282 970,297" stroke="currentColor" strokeWidth="0.85" />

          <polygon points="996,440 996,278 1034,266 1062,280 1062,440" fill="url(#footer-hatch-diag)" />
          <polygon points="1162,440 1162,288 1202,276 1230,290 1230,440" fill="url(#footer-hatch-diag)" />
          <polygon points="1270,440 1270,264 1312,252 1340,266 1340,440" fill="url(#footer-hatch-diag)" />
          <polygon points="1364,440 1364,290 1404,280 1432,292 1432,440" fill="url(#footer-hatch-diag)" />
        </g>

        {/* ------------------------------------------------------------------ */}
        {/* 2. PUFFY DOODLE CLOUDS + SCRIBBLE SHADING + FLOATING CIRCLES       */}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-clouds" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          {/* Upper-left puffy sketch cloud cluster */}
          <path
            d="M54 96 C41 94 35 81 43 70 C41 58 55 46 68 52 C76 40 97 43 99 60 C112 58 122 71 114 84 C120 94 107 104 96 100 C86 105 66 104 54 96 Z"
            strokeWidth="1.2"
          />
          <path d="M51 91 L59 85 L56 94 L67 85 L65 95 L77 86 L75 95 L87 86 L85 94 L95 87" strokeWidth="0.85" />

          {/* Small high cumulus + floating circle */}
          <path
            d="M148 52 C140 50 138 41 144 36 C148 29 160 29 166 35 C175 34 181 44 174 51 C167 56 155 56 148 52 Z"
            strokeWidth="1"
          />
          <path d="M148 48 L154 43 L153 49 L161 43 L160 49 L167 44" strokeWidth="0.7" />
          <circle cx="204" cy="76" r="10" strokeWidth="1" />

          {/* Mid-left light cloud */}
          <path
            d="M238 158 C225 156 220 143 228 133 C225 120 240 109 253 115 C262 102 284 107 286 123 C300 123 308 138 299 151 C289 160 254 161 238 158 Z"
            strokeWidth="1.05"
          />

          {/* Center-left cloud floating above mid-city */}
          <path
            d="M472 224 C459 222 453 209 461 199 C459 186 474 176 487 183 C496 171 516 176 518 193 C531 193 539 206 530 218 C521 226 488 227 472 224 Z"
            strokeWidth="1.05"
          />
          <path d="M469 218 L478 211 L476 220 L487 212 L485 220 L496 212" strokeWidth="0.75" />

          {/* Center-right small cloud */}
          <path
            d="M842 152 C832 150 828 140 834 132 C832 122 844 114 854 119 C862 110 878 114 880 127 C890 127 896 138 889 147 C882 154 855 155 842 152 Z"
            strokeWidth="0.95"
          />
          <circle cx="914" cy="126" r="6.5" strokeWidth="0.9" />

          {/* Upper-right cloud */}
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
          {/* Vertical rising arrows from smaller rooftops */}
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

          <line x1="618" y1="348" x2="618" y2="262" strokeWidth="0.9" />
          <polygon points="618,258 615,267 621,267" fill="currentColor" fillOpacity="0.32" strokeWidth="0.8" />

          <line x1="896" y1="320" x2="896" y2="232" strokeWidth="0.95" />
          <polyline points="892,239 896,231 900,239" strokeWidth="0.95" />

          {/* Diagonal ascending arrows */}
          <line x1="466" y1="354" x2="548" y2="266" strokeWidth="1.05" />
          <polyline points="540,267 549,265 546,274" strokeWidth="1.05" />

          <line x1="726" y1="360" x2="836" y2="256" strokeWidth="1.1" />
          <polygon points="839,253 830,257 835,262" fill="currentColor" fillOpacity="0.35" strokeWidth="0.9" />

          <line x1="1008" y1="304" x2="1096" y2="228" strokeWidth="1.05" />
          <polyline points="1088,229 1097,227 1094,236" strokeWidth="1.05" />

          {/* Sweeping trajectory arcs over the city skyline */}
          <path d="M510 340 C542 222 658 148 836 186" strokeWidth="1" />
          <polygon points="840,187 832,181 831,189" fill="currentColor" fillOpacity="0.3" strokeWidth="0.85" />

          <path d="M622 362 C658 260 768 206 914 238" strokeWidth="1" />
          <polyline points="906,233 915,238 905,241" strokeWidth="1" />

          <path d="M792 366 C856 276 966 226 1094 256" strokeWidth="0.95" />
          <polyline points="1086,250 1095,256 1085,259" strokeWidth="0.95" />
        </g>

        {/* ------------------------------------------------------------------ */}
        {/* 4. DENSE COMPACT CITYSCAPE BUILDINGS (26 smaller buildings across) */}
        {/* ------------------------------------------------------------------ */}
        <g className="footer-sketch-buildings" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
          {/* --- LEFT DISTRICT (x = 0..420) --- */}
          {/* B1 */}
          <polygon points="8,440 8,334 46,322 46,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="46,440 46,322 68,332 68,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polygon points="8,440 8,334 46,322 46,440" fill="url(#footer-window-grid)" stroke="none" />
          <polyline points="6,335 46,322 71,334" strokeWidth="1.15" />
          <line x1="8" y1="330" x2="8" y2="440" strokeWidth="1.05" />
          <line x1="46" y1="318" x2="46" y2="440" strokeWidth="1.15" />
          <line x1="68" y1="332" x2="68" y2="440" strokeWidth="1" />

          {/* B2 (compact tall tower) */}
          <polygon points="62,440 62,286 100,272 100,440" fill="var(--footer-sketch-paper)" fillOpacity="0.9" stroke="none" />
          <polygon points="62,440 62,286 100,272 100,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="100,440 100,272 126,286 126,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="59,287 100,272 129,288" strokeWidth="1.25" />
          <line x1="62" y1="282" x2="62" y2="440" strokeWidth="1.15" />
          <line x1="100" y1="268" x2="100" y2="440" strokeWidth="1.25" />
          <line x1="126" y1="286" x2="126" y2="440" strokeWidth="1.05" />
          <line x1="88" y1="276" x2="88" y2="258" strokeWidth="0.9" />

          {/* B3 (low foreground annex) */}
          <polygon points="118,440 118,354 152,344 152,440" fill="var(--footer-sketch-paper)" fillOpacity="0.9" stroke="none" />
          <polygon points="152,440 152,344 176,356 176,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="115,355 152,344 179,357" strokeWidth="1.1" />
          <line x1="152" y1="340" x2="152" y2="440" strokeWidth="1.1" />
          <line x1="176" y1="356" x2="176" y2="440" strokeWidth="0.95" />

          {/* B4 (slender mid-high tower) */}
          <polygon points="168,440 168,298 206,284 206,440" fill="var(--footer-sketch-paper)" fillOpacity="0.9" stroke="none" />
          <polygon points="168,440 168,298 206,284 206,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="206,440 206,284 234,298 234,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="164,299 206,284 238,300" strokeWidth="1.2" />
          <line x1="168" y1="294" x2="168" y2="440" strokeWidth="1.15" />
          <line x1="206" y1="278" x2="206" y2="440" strokeWidth="1.25" />
          <line x1="234" y1="298" x2="234" y2="440" strokeWidth="1.05" />

          {/* B5 (stepped crown skyscraper) */}
          <polygon points="238,440 238,314 278,300 278,440" fill="var(--footer-sketch-paper)" fillOpacity="0.9" stroke="none" />
          <polygon points="278,440 278,300 306,316 306,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polygon points="238,440 238,314 278,300 278,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="250,309 250,290 276,282 290,290 290,304" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="250,309 250,290 276,282 290,290 290,304" strokeWidth="1" />
          <polyline points="234,315 278,300 310,317" strokeWidth="1.2" />
          <line x1="278" y1="296" x2="278" y2="440" strokeWidth="1.2" />
          <line x1="306" y1="316" x2="306" y2="440" strokeWidth="1.05" />

          {/* B6 */}
          <polygon points="300,440 300,342 338,330 338,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="338,440 338,330 364,342 364,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="297,343 338,330 367,344" strokeWidth="1.15" />
          <line x1="300" y1="338" x2="300" y2="440" strokeWidth="1.05" />
          <line x1="338" y1="326" x2="338" y2="440" strokeWidth="1.15" />
          <line x1="364" y1="342" x2="364" y2="440" strokeWidth="1" />

          {/* B7 */}
          <polygon points="356,440 356,318 394,306 394,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="356,440 356,318 394,306 394,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="394,440 394,306 420,318 420,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="353,319 394,306 423,320" strokeWidth="1.15" />
          <line x1="394" y1="302" x2="394" y2="440" strokeWidth="1.15" />
          <line x1="420" y1="318" x2="420" y2="440" strokeWidth="1" />

          {/* --- CENTER DISTRICT (x = 415..980 — compact lower urban skyline) --- */}
          {/* B8 */}
          <polygon points="414,440 414,358 450,348 450,440" fill="var(--footer-sketch-paper)" fillOpacity="0.86" stroke="none" />
          <polygon points="450,440 450,348 474,360 474,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="411,359 450,348 477,361" strokeWidth="1.1" />
          <line x1="450" y1="344" x2="450" y2="440" strokeWidth="1.05" />
          <line x1="474" y1="360" x2="474" y2="440" strokeWidth="0.95" />

          {/* B9 */}
          <polygon points="478,440 478,340 512,330 512,440" fill="var(--footer-sketch-paper)" fillOpacity="0.86" stroke="none" />
          <polygon points="478,440 478,340 512,330 512,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="512,440 512,330 538,342 538,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="475,341 512,330 541,343" strokeWidth="1.05" />
          <line x1="512" y1="326" x2="512" y2="440" strokeWidth="1.05" />
          <line x1="538" y1="342" x2="538" y2="440" strokeWidth="0.95" />

          {/* B10 */}
          <polygon points="540,440 540,368 576,358 576,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="576,440 576,358 602,370 602,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="537,369 576,358 605,371" strokeWidth="1.05" />
          <line x1="576" y1="354" x2="576" y2="440" strokeWidth="1.05" />
          <line x1="602" y1="370" x2="602" y2="440" strokeWidth="0.9" />

          {/* B11 (narrow center spire) */}
          <polygon points="598,440 598,334 628,324 628,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="598,440 598,334 628,324 628,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="628,440 628,324 652,336 652,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="595,335 628,324 655,337" strokeWidth="1.1" />
          <line x1="628" y1="320" x2="628" y2="440" strokeWidth="1.05" />
          <line x1="628" y1="320" x2="628" y2="304" strokeWidth="0.85" />

          {/* B12 */}
          <polygon points="648,440 648,354 686,344 686,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="686,440 686,344 712,356 712,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="645,355 686,344 715,357" strokeWidth="1.05" />
          <line x1="686" y1="340" x2="686" y2="440" strokeWidth="1.05" />

          {/* B13 */}
          <polygon points="710,440 710,336 746,326 746,440" fill="var(--footer-sketch-paper)" fillOpacity="0.86" stroke="none" />
          <polygon points="710,440 710,336 746,326 746,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="746,440 746,326 772,338 772,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="707,337 746,326 775,339" strokeWidth="1.1" />
          <line x1="746" y1="322" x2="746" y2="440" strokeWidth="1.05" />

          {/* B14 */}
          <polygon points="772,440 772,358 808,348 808,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="808,440 808,348 834,360 834,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="769,359 808,348 837,361" strokeWidth="1.05" />
          <line x1="808" y1="344" x2="808" y2="440" strokeWidth="1" />

          {/* B15 */}
          <polygon points="832,440 832,324 868,312 868,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="832,440 832,324 868,312 868,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="868,440 868,312 894,324 894,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="829,325 868,312 897,325" strokeWidth="1.15" />
          <line x1="868" y1="308" x2="868" y2="440" strokeWidth="1.1" />

          {/* B16 */}
          <polygon points="894,440 894,344 930,332 930,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="930,440 930,332 958,346 958,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="891,345 930,332 961,347" strokeWidth="1.1" />
          <line x1="930" y1="328" x2="930" y2="440" strokeWidth="1.1" />
          <line x1="958" y1="346" x2="958" y2="440" strokeWidth="0.95" />

          {/* B17 */}
          <polygon points="956,440 956,312 992,300 992,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="956,440 956,312 992,300 992,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="992,440 992,300 1018,314 1018,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="953,313 992,300 1021,315" strokeWidth="1.15" />
          <line x1="992" y1="296" x2="992" y2="440" strokeWidth="1.15" />

          {/* --- RIGHT DISTRICT + WIREFRAME TOWERS (x = 1015..1440) --- */}
          {/* Compact Wireframe Construction Skyscraper 1 */}
          <g className="footer-sketch-wireframe">
            <polyline points="1032,440 1032,334 1086,314 1086,440" strokeWidth="1.05" />
            <polyline points="1086,314 1126,332 1126,440" strokeWidth="1" />
            <polyline points="1046,328 1046,278 1090,264 1090,314" strokeWidth="1" />
            <polyline points="1090,264 1114,276 1114,326" strokeWidth="0.95" />
            <polyline points="1062,272 1062,250 1090,240 1102,246 1102,268" strokeWidth="0.9" />

            {/* Drafting perspective construction lines */}
            <line x1="1002" y1="346" x2="1164" y2="286" strokeWidth="0.8" />
            <line x1="1018" y1="288" x2="1142" y2="248" strokeWidth="0.75" />
            <line x1="1086" y1="230" x2="1086" y2="320" strokeWidth="0.8" />
            <line x1="1032" y1="364" x2="1182" y2="344" strokeWidth="0.75" />
            <polygon points="1186,343 1178,340 1179,347" fill="currentColor" fillOpacity="0.35" strokeWidth="0.65" />
          </g>

          {/* Compact Wireframe Tower 2 */}
          <g className="footer-sketch-wireframe">
            <polyline points="1136,440 1136,348 1178,334 1178,440" strokeWidth="0.95" />
            <polyline points="1178,334 1206,348 1206,440" strokeWidth="0.9" />
            <line x1="1120" y1="354" x2="1224" y2="318" strokeWidth="0.7" />
          </g>

          {/* B18 */}
          <polygon points="1202,440 1202,306 1244,292 1244,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="1202,440 1202,306 1244,292 1244,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="1244,440 1244,292 1274,306 1274,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="1198,307 1244,292 1278,308" strokeWidth="1.2" />
          <line x1="1202" y1="302" x2="1202" y2="440" strokeWidth="1.1" />
          <line x1="1244" y1="286" x2="1244" y2="440" strokeWidth="1.2" />
          <line x1="1274" y1="306" x2="1274" y2="440" strokeWidth="1" />

          {/* B19 (tallest right-edge compact spire) */}
          <polygon points="1272,440 1272,278 1314,264 1314,440" fill="var(--footer-sketch-paper)" fillOpacity="0.9" stroke="none" />
          <polygon points="1272,440 1272,278 1314,264 1314,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="1314,440 1314,264 1344,280 1344,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="1268,279 1314,264 1348,282" strokeWidth="1.25" />
          <line x1="1314" y1="258" x2="1314" y2="440" strokeWidth="1.25" />
          <line x1="1314" y1="258" x2="1314" y2="240" strokeWidth="0.9" />
          <line x1="1344" y1="280" x2="1344" y2="440" strokeWidth="1.05" />

          {/* B20 */}
          <polygon points="1342,440 1342,324 1380,312 1380,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="1380,440 1380,312 1406,326 1406,440" fill="url(#footer-hatch-diag)" stroke="none" />
          <polyline points="1338,325 1380,312 1409,327" strokeWidth="1.15" />
          <line x1="1380" y1="308" x2="1380" y2="440" strokeWidth="1.15" />
          <line x1="1406" y1="326" x2="1406" y2="440" strokeWidth="1" />

          {/* B21 (far-right edge anchor block) */}
          <polygon points="1398,440 1398,342 1432,332 1432,440" fill="var(--footer-sketch-paper)" fillOpacity="0.88" stroke="none" />
          <polygon points="1398,440 1398,342 1432,332 1432,440" fill="url(#footer-window-grid)" stroke="none" />
          <polygon points="1432,440 1432,332 1446,340 1446,440" fill="url(#footer-hatch-cross)" stroke="none" />
          <polyline points="1395,343 1432,332 1446,340" strokeWidth="1.1" />
          <line x1="1432" y1="328" x2="1432" y2="440" strokeWidth="1.1" />

          {/* Ground baseline double sketch stroke */}
          <line x1="0" y1="438" x2="1440" y2="438" strokeWidth="1.1" />
        </g>
      </svg>

      {/* Soft paper readability veil fading behind footer text columns */}
      <div className="footer-sketch-veil" />
    </div>
  );
}
