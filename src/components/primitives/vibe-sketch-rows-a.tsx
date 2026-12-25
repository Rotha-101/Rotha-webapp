import {
  CanopyInfoBox,
  ManifoldSphere,
  MiniMathShape,
  QuantumCircuit,
  SpectralAperture,
  WaveDiagram,
} from "@/components/primitives/vibe-sketch-parts";

function Label({ x, y, text }: { x: number; y: number; text: string }) {
  return (
    <text
      x={x}
      y={y}
      textAnchor="middle"
      fontSize="12.5"
      fontWeight="700"
      fill="currentColor"
      className="meme-ink"
    >
      {text}
    </text>
  );
}

/**
 * Canopy Rows 1–3 (31 completely unique Math, ML, Quantum, and Signal charts).
 */
export function VibeCanopyRowsA() {
  return (
    <>
      {/* ================================================================== */}
      {/* ROW 1 — 11 DISTINCT PANELS                                         */}
      {/* ================================================================== */}

      {/* 1. Isometric 3D Cubic Salt Lattice */}
      <g>
        <Label x={190} y={108} text="3D Cubic Lattice" />
        {[0, 1].map((z) =>
          [0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => {
              const px = 142 + c * 30 + z * 20;
              const py = 132 + r * 28 - z * 11;
              return (
                <g key={`${z}-${r}-${c}`}>
                  {c < 2 ? (
                    <line x1={px} y1={py} x2={px + 30} y2={py} stroke="currentColor" strokeWidth="1" opacity="0.55" />
                  ) : null}
                  {r < 2 ? (
                    <line x1={px} y1={py} x2={px} y2={py + 28} stroke="currentColor" strokeWidth="1" opacity="0.55" />
                  ) : null}
                  {z === 0 ? (
                    <line x1={px} y1={py} x2={px + 20} y2={py - 11} stroke="currentColor" strokeWidth="0.9" opacity="0.4" />
                  ) : null}
                  <circle
                    cx={px}
                    cy={py}
                    r={z === 0 ? 5 : 4}
                    fill={(r + c + z) % 2 === 0 ? "url(#grad-sphere-sky)" : "url(#grad-sphere-coral)"}
                    stroke="currentColor"
                    strokeWidth="0.85"
                  />
                </g>
              );
            }),
          ),
        )}
      </g>

      {/* 2. Quantum Params Card */}
      <CanopyInfoBox
        x={272}
        y={104}
        w={165}
        h={104}
        title="Quantum Params"
        lines={["Hadamard |0⟩ → |+⟩", "η = 0.984 · SNR 34dB", "f₀ = 50.00 Hz (Grid)", "ΔSOC ±0.20% bound"]}
        tone="sky"
      />

      {/* 3. Fractal Sierpiński Triangle Mesh */}
      <g>
        <Label x={534} y={96} text="Sierpiński Mesh" />
        <polygon points="534,110 478,206 590,206" className="meme-fill-wash-sky" stroke="currentColor" strokeWidth="1.4" />
        <polygon points="534,206 506,158 562,158" className="meme-fill-paper" stroke="currentColor" strokeWidth="1.2" />
        <polygon points="534,158 520,134 548,134" className="meme-fill-teal" stroke="currentColor" strokeWidth="1" />
        <polygon points="506,206 492,182 520,182" className="meme-fill-gold" stroke="currentColor" strokeWidth="1" />
        <polygon points="562,206 548,182 576,182" className="meme-fill-coral" stroke="currentColor" strokeWidth="1" />
      </g>

      {/* 4. 3D CNN Perspective Feature Maps */}
      <g>
        <Label x={718} y={96} text="CNN Feature Stack" />
        <g transform="translate(642, 126)">
          {[
            { dx: 0, dy: 0, w: 42, h: 72, cls: "meme-fill-wash-sky" },
            { dx: 34, dy: 6, w: 36, h: 60, cls: "meme-fill-wash-teal" },
            { dx: 66, dy: 12, w: 30, h: 48, cls: "meme-fill-wash-gold" },
            { dx: 96, dy: 18, w: 24, h: 36, cls: "meme-fill-coral" },
          ].map((f, i) => (
            <rect
              key={i}
              x={f.dx}
              y={f.dy}
              width={f.w}
              height={f.h}
              rx={3}
              transform={`skewY(-14)`}
              className={f.cls}
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.92"
            />
          ))}
        </g>
        <line x1={772} y1={154} x2={800} y2={154} stroke="currentColor" strokeWidth="1.5" />
        <polygon points="804,154 796,150 796,158" fill="currentColor" />
      </g>

      {/* 5. 3-Qubit Hadamard + CNOT Circuit */}
      <QuantumCircuit
        x={845}
        y={108}
        w={172}
        h={102}
        rails={3}
        gates={[
          { rail: 0, col: 0, text: "H", tone: "teal" },
          { rail: 1, col: 0, text: "X", tone: "sky" },
          { rail: 2, col: 0, text: "Rz", tone: "gold" },
          { rail: 2, col: 2, text: "M", tone: "coral" },
        ]}
        cnots={[{ col: 1, ctrl: 0, target: 1 }, { col: 2, ctrl: 1, target: 2 }]}
        label="Hadamard + CNOT"
      />

      {/* 6. 6-Axis Radar / Spider Chart */}
      <g>
        <Label x={1126} y={96} text="Radar Benchmark" />
        {[1, 0.66, 0.35].map((s, idx) => (
          <polygon
            key={idx}
            points={Array.from({ length: 6 }, (_, i) => {
              const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
              return `${Math.round(1126 + Math.cos(a) * 48 * s)},${Math.round(160 + Math.sin(a) * 48 * s)}`;
            }).join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.9"
            opacity="0.45"
          />
        ))}
        <polygon
          points="1126,116 1166,142 1158,188 1126,196 1090,178 1094,138"
          className="meme-fill-wash-teal meme-stroke-teal"
          strokeWidth="1.8"
          opacity="0.88"
        />
      </g>

      {/* 7. Violin & Boxplot Quartiles */}
      <g>
        <Label x={1294} y={96} text="Quartile Violins" />
        {[
          { x: 1246, cls: "meme-fill-wash-sky meme-stroke-sky", yTop: 120, yBot: 196 },
          { x: 1294, cls: "meme-fill-wash-teal meme-stroke-teal", yTop: 114, yBot: 202 },
          { x: 1342, cls: "meme-fill-wash-gold meme-stroke-coral", yTop: 128, yBot: 192 },
        ].map((v, i) => (
          <g key={i}>
            <line x1={v.x} y1={v.yTop - 6} x2={v.x} y2={v.yBot + 6} stroke="currentColor" strokeWidth="1.1" />
            <path
              d={`M${v.x} ${v.yTop} C${v.x + 18} ${v.yTop + 20} ${v.x + 14} ${v.yBot - 18} ${v.x} ${v.yBot} C${v.x - 14} ${v.yBot - 18} ${v.x - 18} ${v.yTop + 20} ${v.x} ${v.yTop} Z`}
              className={v.cls}
              strokeWidth="1.4"
            />
            <line x1={v.x - 8} y1={(v.yTop + v.yBot) / 2} x2={v.x + 8} y2={(v.yTop + v.yBot) / 2} stroke="currentColor" strokeWidth="2" />
          </g>
        ))}
      </g>

      {/* 8. Beat Frequency Interferometry */}
      <WaveDiagram x={1402} y={114} w={192} h={92} mode="beat" label="Beat Frequency ω₁−ω₂" />

      {/* 9. Aromatic Benzene Ring */}
      <g>
        <Label x={1690} y={96} text="Benzene π-Ring" />
        <polygon
          points={Array.from({ length: 6 }, (_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return `${Math.round(1690 + Math.cos(a) * 42)},${Math.round(160 + Math.sin(a) * 42)}`;
          }).join(" ")}
          className="meme-fill-wash-gold"
          stroke="currentColor"
          strokeWidth="1.6"
        />
        <circle cx={1690} cy={160} r={24} fill="none" strokeWidth="1.6" strokeDasharray="4 3" className="meme-stroke-coral" />
        {Array.from({ length: 6 }, (_, i) => {
          const a = (i / 6) * Math.PI * 2;
          return <circle key={i} cx={1690 + Math.cos(a) * 42} cy={160 + Math.sin(a) * 42} r={5} fill="url(#grad-sphere-sky)" stroke="currentColor" strokeWidth="0.9" />;
        })}
      </g>

      {/* 10. Gaussian Normal Distribution (μ ± 3σ) */}
      <g>
        <Label x={1880} y={96} text="Gaussian μ ± 3σ" />
        <path d="M1788 202 C1826 202 1844 114 1880 114 C1916 114 1934 202 1972 202 Z" className="meme-fill-wash-sky" stroke="currentColor" strokeWidth="1.6" />
        <path d="M1852 202 C1860 156 1868 114 1880 114 C1892 114 1900 156 1908 202 Z" className="meme-fill-teal" opacity="0.35" />
        <line x1={1880} y1={114} x2={1880} y2={204} stroke="currentColor" strokeWidth="1.1" strokeDasharray="3 2" />
      </g>

      {/* 11. Markov Transition Chain S0 <-> S1 -> S2 */}
      <g>
        <Label x={2136} y={96} text="Markov Chain S₀⇄S₁" />
        <circle cx={2050} cy={162} r={20} fill="url(#grad-sphere-teal)" stroke="currentColor" strokeWidth="1.3" />
        <circle cx={2136} cy={162} r={20} fill="url(#grad-sphere-sky)" stroke="currentColor" strokeWidth="1.3" />
        <circle cx={2222} cy={162} r={20} fill="url(#grad-sphere-gold)" stroke="currentColor" strokeWidth="1.3" />
        <path d="M2070 148 Q2093 128 2116 148" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <path d="M2116 176 Q2093 196 2070 176" fill="none" stroke="currentColor" strokeWidth="1.3" />
        <line x1={2158} y1={162} x2={2198} y2={162} stroke="currentColor" strokeWidth="1.4" />
        <polygon points="2200,162 2192,158 2192,166" fill="currentColor" />
      </g>

      {/* ================================================================== */}
      {/* ROW 2 — 10 DISTINCT PANELS                                         */}
      {/* ================================================================== */}

      {/* 12. Orbitals (s,p,d,f) */}
      <MiniMathShape x={86} y={292} w={96} h={112} kind="orbitals" label="Orbitals (s,p,d,f)" />

      {/* 13. Fermi-Dirac Logistic Sigmoid σ(z) */}
      <g>
        <Label x={278} y={288} text="Sigmoid σ(z)" />
        <line x1={214} y1={352} x2={342} y2={352} stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.5" />
        <line x1={278} y1={302} x2={278} y2={402} stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
        <path d="M218 394 C260 394 268 310 338 310" fill="none" strokeWidth="2.2" className="meme-stroke-coral" />
        <circle cx={278} cy={352} r={4.5} className="meme-fill-gold" stroke="currentColor" strokeWidth="1" />
      </g>

      {/* 14. Gabor Wavelet Packet */}
      <WaveDiagram x={386} y={298} w={180} h={98} mode="packet" label="Gabor Packet Ψ(x,t)" />

      {/* 15. 3D Bloch Sphere */}
      <ManifoldSphere cx={654} cy={350} r={44} variant="bloch" label="Bloch Sphere |ψ⟩" />

      {/* 16. Underdamped Impulse Decay */}
      <WaveDiagram x={754} y={298} w={192} h={98} mode="damping" label="Impulse Decay e⁻ᵗ" />

      {/* 17. ROC / AUC Classifier Curve */}
      <g>
        <Label x={1054} y={288} text="ROC AUC = 0.96" />
        <rect x={988} y={302} width={132} height={96} className="meme-fill-wash-teal" opacity="0.35" />
        <polyline points="988,302 988,398 1120,398" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <line x1={988} y1={398} x2={1120} y2={302} stroke="currentColor" strokeWidth="1.1" strokeDasharray="4 3" opacity="0.6" />
        <path d="M988 398 C992 318 1020 304 1120 302" fill="none" strokeWidth="2.2" className="meme-stroke-emerald" />
      </g>

      {/* 18. Attention Matrix Heatmap 4x4 (Q·Kᵀ) */}
      <g>
        <Label x={1238} y={288} text="Attention Q·Kᵀ" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => {
            const strong = r === c || (r + c === 3);
            return (
              <rect
                key={`${r}-${c}`}
                x={1190 + c * 24}
                y={304 + r * 22}
                width={21}
                height={19}
                rx={2}
                className={strong ? "meme-fill-sky" : r % 2 === 0 ? "meme-fill-wash-teal" : "meme-fill-wash-gold"}
                stroke="currentColor"
                strokeWidth="0.9"
              />
            );
          }),
        )}
      </g>

      {/* 19. Symmetric Switching Interferogram */}
      <SpectralAperture x={1350} y={298} w={215} h={100} variant="heatmap" label="Symmetric Switching" />

      {/* 20. 3D Isometric Torus Manifold */}
      <g>
        <Label x={1692} y={288} text="Torus Manifold T²" />
        <ellipse cx={1692} cy={352} rx={68} ry={34} fill="url(#grad-sphere-violet)" opacity="0.45" stroke="currentColor" strokeWidth="1.5" />
        <ellipse cx={1692} cy={352} rx={26} ry={11} className="meme-fill-paper" stroke="currentColor" strokeWidth="1.4" />
        <ellipse cx={1692} cy={352} rx={48} ry={22} fill="none" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 2" />
      </g>

      {/* 21. PCA Scatter + Eigen-Axes */}
      <g>
        <Label x={1916} y={288} text="PCA Eigen Axes" />
        <line x1={1838} y1={398} x2={1994} y2={306} strokeWidth="1.8" className="meme-stroke-coral" />
        <line x1={1874} y1={314} x2={1958} y2={390} strokeWidth="1.5" className="meme-stroke-sky" />
        {[
          [1864, 378], [1882, 368], [1896, 356], [1912, 344], [1928, 348],
          [1942, 336], [1956, 326], [1904, 364], [1924, 332], [1876, 386],
        ].map(([px, py], i) => (
          <circle key={i} cx={px} cy={py} r={3.5} className="meme-fill-teal" stroke="currentColor" strokeWidth="0.7" />
        ))}
      </g>

      {/* 22. Exponential Step Envelope */}
      <WaveDiagram x={2055} y={298} w={195} h={98} mode="telemetry" label="Step Nadir e⁻ᵗ" />

      {/* ================================================================== */}
      {/* ROW 3 — 9 DISTINCT CORE PANELS                                     */}
      {/* ================================================================== */}

      {/* 23. Feynman Scattering Vertex (e- + e+ -> 2γ) */}
      <g>
        <Label x={156} y={474} text="Feynman Vertex" />
        <line x1={88} y1={498} x2={134} y2={542} stroke="currentColor" strokeWidth="1.7" />
        <line x1={88} y1={586} x2={134} y2={542} stroke="currentColor" strokeWidth="1.7" />
        <path d="M134 542 Q144 530 152 542 T170 542 T188 542" fill="none" strokeWidth="1.9" className="meme-stroke-gold" />
        <line x1={188} y1={542} x2={228} y2={498} stroke="currentColor" strokeWidth="1.7" />
        <line x1={188} y1={542} x2={228} y2={586} stroke="currentColor" strokeWidth="1.7" />
        <circle cx={134} cy={542} r={4} className="meme-fill-coral" />
        <circle cx={188} cy={542} r={4} className="meme-fill-sky" />
      </g>

      {/* 24. STFT Vertical Spectrogram */}
      <SpectralAperture x={282} y={486} w={68} h={112} variant="waterfall" label="STFT" />

      {/* 25. K-Means Voronoi 3-Cluster Scatter */}
      <g>
        <Label x={474} y={474} text="Voronoi K-Means" />
        <line x1={474} y1={542} x2={410} y2={492} stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={474} y1={542} x2={542} y2={502} stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1={474} y1={542} x2={474} y2={598} stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 3" />
        {[
          [432, 540], [446, 560], [420, 568], [452, 578],
        ].map(([x, y], i) => <circle key={`a-${i}`} cx={x} cy={y} r={4.5} className="meme-fill-teal" />)}
        {[
          [474, 504], [492, 514], [456, 510],
        ].map(([x, y], i) => <circle key={`b-${i}`} cx={x} cy={y} r={4.5} className="meme-fill-sky" />)}
        {[
          [512, 550], [526, 568], [500, 576], [534, 542],
        ].map(([x, y], i) => <circle key={`c-${i}`} cx={x} cy={y} r={4.5} className="meme-fill-coral" />)}
      </g>

      {/* 26. Double-Slit Interference Arcs */}
      <g>
        <Label x={658} y={474} text="Double-Slit Arcs" />
        {[18, 32, 46].map((rad, i) => (
          <g key={i} fill="none" strokeWidth="1.2" opacity="0.72">
            <circle cx={638} cy={544} r={rad} className="meme-stroke-sky" />
            <circle cx={678} cy={544} r={rad} className="meme-stroke-teal" />
          </g>
        ))}
      </g>

      {/* 27. Radial Vector Flux Core (∇·E = ρ/ε₀) */}
      <ManifoldSphere cx={845} cy={546} r={44} variant="flux" label="Radial Flux Core (∇·E)" />

      {/* 28. Harmonic Potential Wells V(x) */}
      <WaveDiagram x={976} y={492} w={184} h={98} mode="harmonics" label="Harmonic Wells V(x)" />

      {/* 29. Polar Diffraction Starburst (ONLY ONE IN CANOPY!) */}
      <SpectralAperture x={1214} y={482} w={210} h={120} variant="starburst" label="Polar Diffraction Burst" />

      {/* 30. Maxwell-Boltzmann Thermal Curves */}
      <g>
        <Label x={1566} y={474} text="Maxwell-Boltzmann T" />
        <polyline points="1484,494 1484,592 1648,592" fill="none" stroke="currentColor" strokeWidth="1.1" />
        <path d="M1484 592 C1496 592 1504 504 1524 504 C1546 504 1564 592 1644 592" fill="none" strokeWidth="1.8" className="meme-stroke-sky" />
        <path d="M1484 592 C1502 592 1520 526 1546 526 C1574 526 1592 592 1644 592" fill="none" strokeWidth="1.8" className="meme-stroke-amber" />
        <path d="M1484 592 C1510 592 1538 548 1568 548 C1598 548 1616 592 1644 592" fill="none" strokeWidth="1.8" className="meme-stroke-coral" />
      </g>

      {/* 31. BESS Randles Equivalent Circuit (R₀ - R₁||C₁) */}
      <g>
        <Label x={1826} y={474} text="BESS Randles ECM" />
        {/* Battery Cell */}
        <line x1={1716} y1={528} x2={1716} y2={560} stroke="currentColor" strokeWidth="2.4" />
        <line x1={1726} y1={536} x2={1726} y2={552} stroke="currentColor" strokeWidth="1.4" />
        <line x1={1726} y1={544} x2={1754} y2={544} stroke="currentColor" strokeWidth="1.3" />
        {/* Series Resistor R0 */}
        <polyline points="1754,544 1762,534 1770,554 1778,534 1786,554 1794,544" fill="none" strokeWidth="1.6" className="meme-stroke-teal" />
        <line x1={1794} y1={544} x2={1822} y2={544} stroke="currentColor" strokeWidth="1.3" />
        {/* Parallel RC loop */}
        <line x1={1822} y1={520} x2={1822} y2={568} stroke="currentColor" strokeWidth="1.2" />
        <rect x={1844} y={512} width={38} height={14} rx={2} className="meme-fill-wash-sky" stroke="currentColor" strokeWidth="1.2" />
        <line x1={1822} y1={520} x2={1844} y2={520} stroke="currentColor" strokeWidth="1.2" />
        <line x1={1882} y1={520} x2={1904} y2={520} stroke="currentColor" strokeWidth="1.2" />
        <line x1={1822} y1={568} x2={1856} y2={568} stroke="currentColor" strokeWidth="1.2" />
        <line x1={1856} y1={556} x2={1856} y2={580} strokeWidth="2" className="meme-stroke-coral" />
        <line x1={1866} y1={556} x2={1866} y2={580} strokeWidth="2" className="meme-stroke-coral" />
        <line x1={1866} y1={568} x2={1904} y2={568} stroke="currentColor" strokeWidth="1.2" />
        <line x1={1904} y1={520} x2={1904} y2={568} stroke="currentColor" strokeWidth="1.2" />
        <line x1={1904} y1={544} x2={1930} y2={544} stroke="currentColor" strokeWidth="1.3" />
      </g>

      {/* 32. PACF / ACF Impulse Correlogram */}
      <MiniMathShape x={1986} y={490} w={122} h={104} kind="bars" label="ACF(k) Spikes" />

      {/* 33. Hamiltonian Eigenstate Card */}
      <CanopyInfoBox
        x={2142}
        y={488}
        w={172}
        h={106}
        title="Hamiltonian Ĥψ=Eψ"
        lines={["[Ĥ, p̂] = 0 · Unitary U", "∇²ψ + k²ψ = 0", "Z = Σ exp(−βEₙ)"]}
        tone="gold"
      />
    </>
  );
}
