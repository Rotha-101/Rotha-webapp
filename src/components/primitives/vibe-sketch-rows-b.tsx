import {
  CanopyInfoBox,
  CrystalSphere,
  MiniMathShape,
  NeuralNetGraph,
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
 * Canopy Rows 4–6 (29 additional completely unique diagrams, zero duplicates).
 */
export function VibeCanopyRowsB() {
  return (
    <>
      {/* ================================================================== */}
      {/* ROW 4 — 10 DISTINCT PANELS                                         */}
      {/* ================================================================== */}

      {/* 34. Double Helix Strand */}
      <g>
        <Label x={138} y={666} text="Double Helix" />
        {[692, 708, 742, 758].map((y, i) => (
          <line
            key={i}
            x1={116}
            y1={y}
            x2={160}
            y2={y}
            stroke="currentColor"
            strokeWidth="1.3"
            opacity="0.65"
          />
        ))}
        <path d="M112 680 C112 706 164 714 164 730 C164 746 112 754 112 780" fill="none" strokeWidth="2.3" className="meme-stroke-sky" />
        <path d="M164 680 C164 706 112 714 112 730 C112 746 164 754 164 780" fill="none" strokeWidth="2.3" className="meme-stroke-coral" />
      </g>

      {/* 35. 4-Layer Deep MLP (Only MLP Graph in Canopy) */}
      <NeuralNetGraph x={228} y={680} w={175} h={100} layers={[3, 5, 4, 2]} label="Deep MLP Classifier" />

      {/* 36. Shannon Entropy Inverted Parabola H(p) */}
      <g>
        <Label x={510} y={666} text="Entropy H(p)" />
        <polyline points="448,684 448,776 574,776" fill="none" stroke="currentColor" strokeWidth="1.1" />
        <path d="M452 776 Q510 644 570 776" className="meme-fill-wash-gold meme-stroke-gold" strokeWidth="2.2" />
        <line x1={510} y1={710} x2={510} y2={776} stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" />
      </g>

      {/* 37. Gradient Descent Optimization Contours */}
      <MiniMathShape x={622} y={678} w={138} h={104} kind="contours" label="Gradient ∇L(θ)" />

      {/* 38. Bode Magnitude Slope (-20 dB/dec) */}
      <g>
        <Label x={872} y={666} text="Bode −20 dB/dec" />
        <rect x={800} y={682} width={144} height={92} className="meme-fill-paper" stroke="currentColor" strokeWidth="1.1" />
        <line x1={800} y1={720} x2={944} y2={720} stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" />
        <polyline points="804,704 860,704 938,766" fill="none" strokeWidth="2.2" className="meme-stroke-teal" />
        <circle cx={860} cy={704} r={3.8} className="meme-fill-coral" />
      </g>

      {/* 39. Quant OHLC Candlesticks */}
      <g>
        <Label x={1074} y={666} text="OHLC Volatility" />
        {[
          { x: 1002, y: 718, h: 32, wickTop: 702, wickBot: 766, up: true },
          { x: 1028, y: 706, h: 28, wickTop: 690, wickBot: 748, up: true },
          { x: 1054, y: 710, h: 36, wickTop: 696, wickBot: 764, up: false },
          { x: 1080, y: 726, h: 26, wickTop: 710, wickBot: 770, up: false },
          { x: 1106, y: 702, h: 34, wickTop: 686, wickBot: 750, up: true },
          { x: 1132, y: 694, h: 28, wickTop: 682, wickBot: 738, up: true },
        ].map((c, i) => (
          <g key={i}>
            <line x1={c.x} y1={c.wickTop} x2={c.x} y2={c.wickBot} stroke="currentColor" strokeWidth="1.1" />
            <rect
              x={c.x - 6}
              y={c.y}
              width={12}
              height={c.h}
              className={c.up ? "meme-fill-teal" : "meme-fill-coral"}
              stroke="currentColor"
              strokeWidth="0.9"
            />
          </g>
        ))}
      </g>

      {/* 40. Vector Curl Field (∇ × B) */}
      <g>
        <Label x={1268} y={666} text="Curl Field ∇×B" />
        {[0, 1].map((row) =>
          [0, 1, 2, 3].map((col) => {
            const cx = 1204 + col * 42;
            const cy = 708 + row * 48;
            return (
              <g key={`${row}-${col}`}>
                <path
                  d={`M${cx - 12} ${cy} A12 12 0 1 1 ${cx + 8} ${cy + 9}`}
                  fill="none"
                  strokeWidth="1.5"
                  className={(row + col) % 2 === 0 ? "meme-stroke-sky" : "meme-stroke-violet"}
                />
                <polygon points={`${cx + 12},${cy + 6} ${cx + 5},${cy + 4} ${cx + 8},${cy + 13}`} fill="currentColor" />
              </g>
            );
          }),
        )}
      </g>

      {/* 41. Phase-Space Lorenz Butterfly Attractor */}
      <g>
        <Label x={1476} y={666} text="Lorenz Attractor" />
        <path
          d="M1476 732 C1434 686 1392 722 1432 764 C1458 784 1474 756 1476 732 C1478 708 1496 680 1524 700 C1560 738 1518 776 1476 732 Z"
          fill="none"
          strokeWidth="1.7"
          className="meme-stroke-magenta"
        />
        <ellipse cx={1446} cy={732} rx={16} ry={12} fill="none" strokeWidth="1" className="meme-stroke-sky" />
        <ellipse cx={1506} cy={732} rx={16} ry={12} fill="none" strokeWidth="1" className="meme-stroke-sky" />
      </g>

      {/* 42. Time-Series Decomposition (Y = T + S + ε) */}
      <WaveDiagram x={1606} y={680} w={194} h={94} mode="decomp" label="Y_t = T_t + S_t + ε_t" />

      {/* 43. Upper-Triangular Correlation Mosaic (r ∈ [-1,1]) */}
      <g>
        <Label x={1930} y={666} text="Corr Matrix rᵢⱼ" />
        {[0, 1, 2, 3].map((r) =>
          [0, 1, 2, 3].map((c) => {
            if (c < r) return null;
            return (
              <rect
                key={`${r}-${c}`}
                x={1882 + c * 24}
                y={684 + r * 22}
                width={20}
                height={18}
                rx={2}
                className={c === r ? "meme-fill-ink" : c - r === 1 ? "meme-fill-teal" : "meme-fill-coral"}
                opacity={c === r ? 0.85 : 0.72}
              />
            );
          }),
        )}
      </g>

      {/* 44. Hypercube Hyperplane Projection */}
      <CrystalSphere cx={2162} cy={730} r={44} rings={2} atomR={5} tone="sky" label="Isotropic Manifold" />

      {/* ================================================================== */}
      {/* ROW 5 — 10 DISTINCT PANELS                                         */}
      {/* ================================================================== */}

      {/* 45. Bohr Tilted Electron Atom */}
      <g>
        <Label x={138} y={850} text="Bohr Electron Atom" />
        <ellipse cx={138} cy={918} rx={52} ry={18} transform="rotate(30 138 918)" fill="none" strokeWidth="1.4" className="meme-stroke-sky" />
        <ellipse cx={138} cy={918} rx={52} ry={18} transform="rotate(-30 138 918)" fill="none" strokeWidth="1.4" className="meme-stroke-teal" />
        <ellipse cx={138} cy={918} rx={52} ry={18} transform="rotate(90 138 918)" fill="none" strokeWidth="1.4" className="meme-stroke-violet" />
        <circle cx={138} cy={918} r={9} fill="url(#grad-sphere-coral)" stroke="currentColor" strokeWidth="1.1" />
      </g>

      {/* 46. Commutation Algebra Card */}
      <CanopyInfoBox
        x={236}
        y={866}
        w={165}
        h={102}
        title="Commutation Algebra"
        lines={["[x̂, p̂] = iħ", "σₓσᵧ = iσ_z", "Tr(ρ²) ≤ 1 (Mixed)"]}
        tone="paper"
      />

      {/* 47. Postgres BRIN Cylinders + Partitions */}
      <g>
        <Label x={508} y={850} text="Postgres BRIN Slabs" />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={442} y={874 + i * 32} width={132} height={24} rx={4} className={i === 0 ? "meme-fill-wash-teal" : "meme-fill-wash-sky"} stroke="currentColor" strokeWidth="1.15" />
            <text x={508} y={890 + i * 32} textAnchor="middle" fontSize="9.5" fontWeight="600" fill="currentColor" className="meme-ink">
              {i === 0 ? "p_2025_12 (BRIN 64)" : i === 1 ? "p_2026_01 (1s EMS)" : "p_2026_02 (Rollup)"}
            </text>
          </g>
        ))}
      </g>

      {/* 48. Transformer Multi-Head Attention */}
      <g>
        <Label x={718} y={850} text="Multi-Head Attention" />
        {["Q", "K", "V"].map((t, i) => (
          <g key={t}>
            <rect x={632 + i * 62} y={874} width={48} height={22} rx={3} className="meme-fill-wash-sky" stroke="currentColor" strokeWidth="1.1" />
            <text x={656 + i * 62} y={889} textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" className="meme-ink">{t}</text>
            <line x1={656 + i * 62} y1={896} x2={718} y2={926} stroke="currentColor" strokeWidth="1.2" />
          </g>
        ))}
        <rect x={656} y={926} width={124} height={24} rx={4} className="meme-fill-wash-teal" stroke="currentColor" strokeWidth="1.25" />
        <text x={718} y={942} textAnchor="middle" fontSize="10" fontWeight="700" fill="currentColor" className="meme-ink">
          Softmax(QKᵀ/√d)V
        </text>
      </g>

      {/* 49. LSTM Recurrent Gates */}
      <QuantumCircuit
        x={852}
        y={868}
        w={188}
        h={100}
        rails={3}
        gates={[
          { rail: 0, col: 0, text: "f_t", tone: "sky" },
          { rail: 1, col: 1, text: "i_t", tone: "teal" },
          { rail: 2, col: 2, text: "o_t", tone: "coral" },
        ]}
        cnots={[{ col: 1, ctrl: 0, target: 1 }, { col: 2, ctrl: 1, target: 2 }]}
        label="LSTM Cell State"
      />

      {/* 50. Hybrid Stacking Pipeline (SARIMAX + XGBoost -> Blend) */}
      <g>
        <Label x={1184} y={850} text="SARIMAX + XGB Blend" />
        <rect x={1094} y={870} width={78} height={22} rx={3} className="meme-fill-wash-sky" stroke="currentColor" strokeWidth="1.1" />
        <text x={1133} y={885} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor" className="meme-ink">SARIMAX</text>
        <rect x={1094} y={904} width={78} height={22} rx={3} className="meme-fill-wash-teal" stroke="currentColor" strokeWidth="1.1" />
        <text x={1133} y={919} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor" className="meme-ink">XGBoost</text>
        <rect x={1094} y={938} width={78} height={22} rx={3} className="meme-fill-wash-gold" stroke="currentColor" strokeWidth="1.1" />
        <text x={1133} y={953} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="currentColor" className="meme-ink">LSTM Res</text>
        {[881, 915, 949].map((y, idx) => (
          <line key={idx} x1={1172} y1={y} x2={1224} y2={915} stroke="currentColor" strokeWidth="1.2" />
        ))}
        <circle cx={1238} cy={915} r={16} className="meme-fill-coral" stroke="currentColor" strokeWidth="1.2" />
        <text x={1238} y={920} textAnchor="middle" fontSize="13" fontWeight="800" fill="currentColor" className="meme-fill-paper">ŷ</text>
      </g>

      {/* 51. Theorists & Operators Legend Card */}
      <CanopyInfoBox
        x={1308}
        y={858}
        w={205}
        h={118}
        title="Ĥψ = Eψ · Operators"
        lines={["• Schrödinger Wave Eq.", "• Dirac Spinor Field", "• Pauli Exclusion Matrix", "• Feynman Path Integral", "• Bayes & Kalman Filter"]}
        tone="gold"
      />

      {/* 52. 3-Circle Venn Diagram (Math ∩ ML ∩ Domain) */}
      <g>
        <Label x={1628} y={850} text="Math ∩ ML ∩ BESS" />
        <circle cx={1606} cy={906} r={30} className="meme-fill-sky meme-stroke-sky" fillOpacity="0.24" strokeWidth="1.6" />
        <circle cx={1650} cy={906} r={30} className="meme-fill-teal meme-stroke-teal" fillOpacity="0.24" strokeWidth="1.6" />
        <circle cx={1628} cy={938} r={30} className="meme-fill-gold meme-stroke-gold" fillOpacity="0.24" strokeWidth="1.6" />
      </g>

      {/* 53. Sankey Solar -> BESS -> Grid Power Flow */}
      <g>
        <Label x={1844} y={850} text="Sankey PV→BESS" />
        <path d="M1744 888 C1806 888 1824 912 1938 912" fill="none" strokeWidth="11" className="meme-stroke-gold" opacity="0.65" />
        <path d="M1744 924 C1804 924 1828 946 1938 946" fill="none" strokeWidth="14" className="meme-stroke-teal" opacity="0.68" />
        <path d="M1744 958 C1808 958 1832 924 1938 924" fill="none" strokeWidth="8" className="meme-stroke-sky" opacity="0.65" />
        <rect x={1736} y={874} width={10} height={92} rx={2} className="meme-fill-ink" />
        <rect x={1934} y={898} width={10} height={60} rx={2} className="meme-fill-ink" />
      </g>

      {/* 54. Kalman Predict / Update Closed Loop */}
      <g>
        <Label x={2136} y={850} text="Kalman Filter Loop" />
        <rect x={2040} y={876} width={78} height={28} rx={4} className="meme-fill-wash-sky" stroke="currentColor" strokeWidth="1.2" />
        <text x={2079} y={894} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor" className="meme-ink">Predict x̂⁻</text>
        <rect x={2154} y={928} width={78} height={28} rx={4} className="meme-fill-wash-teal" stroke="currentColor" strokeWidth="1.2" />
        <text x={2193} y={946} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="currentColor" className="meme-ink">Update Kₖ</text>
        <path d="M2120 888 Q2194 888 2194 924" fill="none" strokeWidth="1.5" className="meme-stroke-coral" />
        <path d="M2150 944 Q2078 944 2078 908" fill="none" strokeWidth="1.5" className="meme-stroke-teal" />
      </g>

      {/* ================================================================== */}
      {/* ROW 6 — 9 DISTINCT BASE PANELS                                     */}
      {/* ================================================================== */}

      {/* 55. Fibonacci Golden Ratio Squares (φ = 1.618) */}
      <g>
        <Label x={182} y={1018} text="Golden Spiral φ=1.618" />
        <rect x={112} y={1030} width={140} height={86} className="meme-fill-wash-gold" stroke="currentColor" strokeWidth="1.3" />
        <line x1={198} y1={1030} x2={198} y2={1116} stroke="currentColor" strokeWidth="1" />
        <line x1={198} y1={1084} x2={252} y2={1084} stroke="currentColor" strokeWidth="1" />
        <line x1={220} y1={1084} x2={220} y2={1116} stroke="currentColor" strokeWidth="1" />
        <path d="M112 1116 A86 86 0 0 1 198 1030 A54 54 0 0 1 252 1084 A32 32 0 0 1 220 1116 A22 22 0 0 1 198 1094" fill="none" strokeWidth="2.2" className="meme-stroke-coral" />
      </g>

      {/* 56. VAE Trapezoid Encoder -> z -> Decoder */}
      <g>
        <Label x={386} y={1018} text="VAE Bottleneck z" />
        <polygon points="292,1034 366,1054 366,1094 292,1114" className="meme-fill-wash-sky" stroke="currentColor" strokeWidth="1.3" />
        <rect x={378} y={1054} width={16} height={40} rx={2} className="meme-fill-coral" stroke="currentColor" strokeWidth="1.2" />
        <polygon points="406,1054 480,1034 480,1114 406,1094" className="meme-fill-wash-teal" stroke="currentColor" strokeWidth="1.3" />
      </g>

      {/* 57. Dispersion E(k) Bands */}
      <SpectralAperture x={542} y={1028} w={215} h={92} variant="dispersion" label="Dispersion E(k)" />

      {/* 58. Ridge vs Lasso (L1 Diamond + L2 Circle Geometry) */}
      <g>
        <Label x={878} y={1018} text="L₁ vs L₂ Penalty" />
        <line x1={812} y1={1074} x2={944} y2={1074} stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
        <line x1={878} y1={1028} x2={878} y2={1120} stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
        <polygon points="846,1044 876,1074 846,1104 816,1074" className="meme-fill-wash-teal meme-stroke-teal" strokeWidth="1.6" />
        <circle cx={910} cy={1074} r={24} className="meme-fill-wash-sky meme-stroke-sky" strokeWidth="1.6" />
        <ellipse cx={868} cy={1048} rx={22} ry={12} transform="rotate(-24 868 1048)" fill="none" strokeWidth="1.3" className="meme-stroke-coral" />
      </g>

      {/* 59. Conformal Prediction Funnel (95% PI Cone) */}
      <g>
        <Label x={1108} y={1018} text="95% Conformal PI" />
        <polygon points="1014,1074 1204,1036 1204,1112" className="meme-fill-wash-teal" opacity="0.65" />
        <polyline points="1014,1096 1044,1084 1076,1088 1106,1072 1140,1066 1172,1054 1204,1048" fill="none" strokeWidth="1.8" className="meme-stroke-sky" />
      </g>

      {/* 60. Nyquist Polar Loop (-1+0j) */}
      <MiniMathShape x={1276} y={1028} w={118} h={92} kind="spiral" label="Nyquist Polar" />

      {/* 61. State Transition |Ψ0> -> CNOT -> |Ψ1> */}
      <g>
        <Label x={1524} y={1022} text="|Ψ₀⟩ → CNOT → |Ψ₁⟩" />
        <circle cx={1466} cy={1074} r={23} fill="url(#grad-sphere-sky)" stroke="currentColor" strokeWidth="1.2" />
        <line x1={1494} y1={1074} x2={1552} y2={1074} stroke="currentColor" strokeWidth="1.8" />
        <polygon points="1556,1074 1546,1069 1546,1079" fill="currentColor" />
        <circle cx={1584} cy={1074} r={23} fill="url(#grad-sphere-coral)" stroke="currentColor" strokeWidth="1.2" />
      </g>

      {/* 62. Decision Tree Splits */}
      <MiniMathShape x={1652} y={1026} w={156} h={94} kind="tree" label="XGBoost Leaf Splits" />

      {/* 63. Confusion Matrix 2x2 (TP/FP/FN/TN) */}
      <g>
        <Label x={1912} y={1018} text="Confusion Matrix" />
        {[
          { x: 1864, y: 1032, cls: "meme-fill-teal", t: "TP" },
          { x: 1912, y: 1032, cls: "meme-fill-wash-gold", t: "FP" },
          { x: 1864, y: 1072, cls: "meme-fill-wash-gold", t: "FN" },
          { x: 1912, y: 1072, cls: "meme-fill-sky", t: "TN" },
        ].map((q) => (
          <g key={q.t}>
            <rect x={q.x} y={q.y} width={44} height={36} rx={3} className={q.cls} stroke="currentColor" strokeWidth="1.1" />
            <text x={q.x + 22} y={q.y + 22} textAnchor="middle" fontSize="11" fontWeight="700" fill="currentColor" className="meme-ink">{q.t}</text>
          </g>
        ))}
      </g>

      {/* 64. SVD Factor U · Σ · Vᵀ */}
      <MiniMathShape x={2010} y={1028} w={155} h={92} kind="svd" label="SVD Factor U·Σ·Vᵀ" />
    </>
  );
}
