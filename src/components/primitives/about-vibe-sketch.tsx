import { Trans } from "@/components/primitives/trans";
import {
  CanopyGroup,
  CanopyInfoBox,
  CrystalSphere,
  ManifoldSphere,
  MiniMathShape,
  NeuralNetGraph,
  QuantumCircuit,
  SpectralAperture,
  WaveDiagram,
} from "@/components/primitives/vibe-sketch-parts";
import * as tokens from "@/design/tokens";

/**
 * Hand-drawn 4K-sharp vector edition of the "What are you thinking about? /
 * Oh I'm just vibing." meme with 60 densely packed Math, ML, Quantum, and
 * BESS diagrams in Light + Dark parity.
 */
export function AboutVibeSketch() {
  return (
    <figure className={tokens.overrides["about-meme-card"]}>
      <svg
        viewBox="0 0 2400 1640"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-labelledby="about-vibe-sketch-title"
        className={tokens.overrides["about-meme-svg"]}
      >
        <title id="about-vibe-sketch-title">
          Sketch illustration: What are you thinking about? — Oh I am just vibing
          (with 60 Data Science, Quantum Physics, Time-Series, and BESS diagrams).
        </title>

        <defs>
          <radialGradient id="grad-sphere-sky" cx="35%" cy="32%" r="68%">
            <stop offset="0%" className="meme-stop-paper" />
            <stop offset="45%" className="meme-stop-cyan" />
            <stop offset="100%" className="meme-stop-blue" />
          </radialGradient>
          <radialGradient id="grad-sphere-teal" cx="35%" cy="32%" r="68%">
            <stop offset="0%" className="meme-stop-paper" />
            <stop offset="50%" className="meme-stop-emerald" />
            <stop offset="100%" className="meme-stop-cyan" />
          </radialGradient>
          <radialGradient id="grad-sphere-coral" cx="35%" cy="32%" r="68%">
            <stop offset="0%" className="meme-stop-amber" />
            <stop offset="55%" className="meme-stop-coral" />
            <stop offset="100%" className="meme-stop-magenta" />
          </radialGradient>
          <radialGradient id="grad-sphere-gold" cx="35%" cy="32%" r="68%">
            <stop offset="0%" className="meme-stop-paper" />
            <stop offset="55%" className="meme-stop-amber" />
            <stop offset="100%" className="meme-stop-coral" />
          </radialGradient>
          <radialGradient id="grad-sphere-violet" cx="35%" cy="32%" r="68%">
            <stop offset="0%" className="meme-stop-paper" />
            <stop offset="48%" className="meme-stop-violet" />
            <stop offset="100%" className="meme-stop-blue" />
          </radialGradient>

          <linearGradient id="grad-spec-horiz" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" className="meme-stop-blue" />
            <stop offset="25%" className="meme-stop-cyan" />
            <stop offset="50%" className="meme-stop-emerald" />
            <stop offset="75%" className="meme-stop-amber" />
            <stop offset="100%" className="meme-stop-magenta" />
          </linearGradient>
          <linearGradient id="grad-spec-vert" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" className="meme-stop-blue" />
            <stop offset="30%" className="meme-stop-cyan" />
            <stop offset="52%" className="meme-stop-amber" />
            <stop offset="76%" className="meme-stop-coral" />
            <stop offset="100%" className="meme-stop-violet" />
          </linearGradient>
          <radialGradient id="grad-starburst" cx="50%" cy="50%" r="55%">
            <stop offset="0%" className="meme-stop-paper" />
            <stop offset="28%" className="meme-stop-amber" />
            <stop offset="60%" className="meme-stop-magenta" />
            <stop offset="100%" className="meme-stop-violet" />
          </radialGradient>
        </defs>

        {/* ================================================================ */}
        {/* 1. TOWERING SCALLOPED THOUGHT CLOUD CANOPY (~70% OF HEIGHT)      */}
        {/* ================================================================ */}
        <path
          d="M68 380
             C12 300 22 146 122 86
             C176 16 326 12 420 52
             C498 8 668 10 762 52
             C852 8 1030 12 1138 52
             C1242 10 1412 12 1510 52
             C1618 12 1796 16 1898 56
             C2002 14 2184 22 2276 96
             C2376 134 2394 276 2354 378
             C2398 468 2388 612 2348 708
             C2396 818 2376 968 2292 1054
             C2218 1142 2064 1168 1942 1146
             C1826 1184 1662 1178 1546 1146
             C1420 1184 1252 1178 1134 1146
             C1010 1184 840 1178 724 1144
             C598 1182 426 1176 312 1136
             C182 1168 58 1118 32 1012
             C4 912 16 778 52 688
             C10 594 18 466 68 380 Z"
          className="meme-cloud"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Secondary light pencil echo inside cloud rim for sketchbook feel */}
        <path
          d="M84 388 C32 312 42 162 136 102 C192 34 334 30 422 68 C502 24 668 26 760 68 C854 24 1028 28 1136 68 C1242 26 1410 28 1506 68 C1616 28 1792 32 1892 72 C1996 32 2168 40 2258 112 C2354 148 2372 282 2334 378 C2378 468 2368 606 2330 702 C2374 808 2356 954 2274 1038 C2204 1122 2054 1148 1938 1126"
          stroke="currentColor"
          className="meme-muted"
          strokeWidth="1"
          strokeDasharray="6 6"
          opacity="0.4"
          fill="none"
        />

        {/* ================================================================ */}
        {/* 2. 60-PANEL PACKED THOUGHT CLOUD CANOPY (6 DENSE ROWS)           */}
        {/* ================================================================ */}
        <CanopyGroup>
          {/* Subtle interconnecting flow wires across rows */}
          <g stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" opacity="0.42">
            <line x1="210" y1="158" x2="290" y2="158" />
            <line x1="455" y1="158" x2="545" y2="158" />
            <line x1="680" y1="158" x2="770" y2="158" />
            <line x1="940" y1="158" x2="1030" y2="158" />
            <line x1="1200" y1="158" x2="1285" y2="158" />
            <line x1="1465" y1="158" x2="1560" y2="158" />
            <line x1="1760" y1="158" x2="1845" y2="158" />
            <line x1="1995" y1="158" x2="2070" y2="158" />

            <line x1="160" y1="230" x2="160" y2="275" />
            <line x1="620" y1="230" x2="620" y2="275" />
            <line x1="1150" y1="230" x2="1150" y2="275" />
            <line x1="1680" y1="230" x2="1680" y2="275" />
            <line x1="2140" y1="230" x2="2140" y2="275" />

            <line x1="360" y1="425" x2="360" y2="465" />
            <line x1="980" y1="425" x2="980" y2="465" />
            <line x1="1490" y1="425" x2="1490" y2="465" />
            <line x1="2010" y1="425" x2="2010" y2="465" />

            <line x1="260" y1="620" x2="260" y2="660" />
            <line x1="880" y1="620" x2="880" y2="660" />
            <line x1="1410" y1="620" x2="1410" y2="660" />
            <line x1="1960" y1="620" x2="1960" y2="660" />

            <line x1="420" y1="810" x2="420" y2="855" />
            <line x1="1080" y1="810" x2="1080" y2="855" />
            <line x1="1650" y1="810" x2="1650" y2="855" />
            <line x1="2180" y1="810" x2="2180" y2="855" />
          </g>

          {/* ---------------- ROW 1: UPPER FRONTIER (11 PANELS) ---------------- */}
          <CrystalSphere cx={178} cy={170} r={48} rings={3} atomR={5} tone="mixed" label="Hex Atom Lattice" />
          <CanopyInfoBox
            x={292}
            y={104}
            w={165}
            h={106}
            title="Quantum Params"
            lines={["Hadamard |0⟩ → |+⟩", "η = 0.984 · SNR 34dB", "f₀ = 50.00 Hz (Grid)", "ΔSOC ±0.20% bound"]}
            tone="sky"
          />
          <CrystalSphere cx={608} cy={162} r={52} rings={2} atomR={6} tone="sky" label="Isotropic Cluster" />
          <NeuralNetGraph x={770} y={108} w={170} h={104} layers={[3, 5, 4, 2]} label="5-Layer Deep MLP" />
          <QuantumCircuit
            x={1028}
            y={106}
            w={172}
            h={106}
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
          <CrystalSphere cx={1375} cy={162} r={56} rings={3} atomR={5.2} tone="mixed" label="Fullerene Mesh" />
          <QuantumCircuit
            x={1555}
            y={108}
            w={165}
            h={102}
            rails={2}
            gates={[
              { rail: 0, col: 0, text: "S", tone: "gold" },
              { rail: 0, col: 2, text: "T", tone: "teal" },
              { rail: 1, col: 2, text: "H", tone: "sky" },
            ]}
            cnots={[{ col: 1, ctrl: 0, target: 1 }]}
            label="Phase Gate Rail"
          />
          <WaveDiagram x={1754} y={114} w={188} h={92} mode="beat" label="Beat Frequency ω₁−ω₂" />
          <MiniMathShape x={1966} y={112} w={90} h={92} kind="hex" label="Degree Ring" />
          <WaveDiagram x={2082} y={120} w={180} h={88} mode="harmonics" label="Bell States |Φ⁺⟩" />

          {/* ---------------- ROW 2: UPPER-MID BAND (10 PANELS) ---------------- */}
          <MiniMathShape x={82} y={292} w={96} h={112} kind="orbitals" label="Orbitals (s,p,d,f)" />
          <ManifoldSphere cx={250} cy={350} r={34} variant="core" label="Core Shell n=1..3" />
          <WaveDiagram x={334} y={298} w={178} h={96} mode="packet" label="Wave Packet Ψ(x,t)" />
          <ManifoldSphere cx={604} cy={348} r={44} variant="bloch" label="Bloch Sphere |ψ⟩" />
          <WaveDiagram x={706} y={298} w={192} h={96} mode="damping" label="Decoherence Decay" />
          <WaveDiagram x={954} y={298} w={184} h={96} mode="harmonics" label="Wave Propagation" />
          <QuantumCircuit
            x={1192}
            y={294}
            w={168}
            h={104}
            rails={3}
            gates={[
              { rail: 0, col: 0, text: "α", tone: "sky" },
              { rail: 1, col: 1, text: "Z", tone: "gold" },
              { rail: 2, col: 2, text: "γ", tone: "teal" },
            ]}
            cnots={[{ col: 1, ctrl: 0, target: 2 }]}
            label="Spin Coupling"
          />
          <SpectralAperture x={1418} y={296} w={215} h={102} variant="heatmap" label="Symmetric Switching" />
          <MiniMathShape x={1695} y={296} w={150} h={104} kind="tree" label="Scattering (e⁻↔γ)" />
          <NeuralNetGraph x={1908} y={296} w={155} h={104} layers={[2, 4, 3]} label="4-Level Phase Tree" />
          <WaveDiagram x={2105} y={298} w={188} h={96} mode="packet" label="Band Gap Tunnel" />

          {/* ---------------- ROW 3: CORE SCIENTIFIC BAND (10 PANELS) ---------------- */}
          <MiniMathShape x={82} y={482} w={118} h={112} kind="bars" label="Valence Bands" />
          <SpectralAperture x={242} y={482} w={68} h={116} variant="waterfall" label="STFT" />
          <CrystalSphere cx={426} cy={538} r={58} rings={3} atomR={5.4} tone="sky" label="64-Node Polyhedral" />
          <MiniMathShape x={548} y={482} w={122} h={114} kind="spiral" label="Phase Loop" />
          {/* CENTERPIECE: Glowing Radial Vector Flux Core */}
          <ManifoldSphere
            cx={815}
            cy={542}
            r={44}
            variant="flux"
            label="Radial Flux Core (∇·E)"
          />
          <WaveDiagram x={946} y={488} w={196} h={102} mode="harmonics" label="Harmonic Wells V(x)" />
          <SpectralAperture x={1196} y={476} w={210} h={124} variant="starburst" label="Polar Diffraction Burst" />
          <CrystalSphere cx={1512} cy={538} r={48} rings={2} atomR={6} tone="coral" label="Dipole Pair Core" />
          <QuantumCircuit
            x={1624}
            y={488}
            w={186}
            h={102}
            rails={3}
            gates={[
              { rail: 0, col: 0, text: "Tᵢ", tone: "teal" },
              { rail: 1, col: 1, text: "⊗", tone: "gold" },
              { rail: 2, col: 2, text: "Tⱼ", tone: "sky" },
            ]}
            cnots={[{ col: 1, ctrl: 0, target: 1 }]}
            label="Tensor Contraction Tⁱⱼ"
          />
          <MiniMathShape x={1874} y={484} w={132} h={106} kind="bars" label="PACF(k) Spikes" />
          <CanopyInfoBox
            x={2048}
            y={484}
            w={242}
            h={104}
            title="Hamiltonian Eigenstate"
            lines={["Ĥψₙ = Eₙψₙ   [Ĥ, p̂] = 0", "∇²ψ + (2m/ħ²)(E−V)ψ = 0", "Canonical Partition Z = Σ e⁻ᵝᴱ"]}
            tone="gold"
          />

          {/* ---------------- ROW 4: LOWER-MID DENSITY BAND (10 PANELS) ---------------- */}
          <CrystalSphere cx={142} cy={726} r={42} rings={1} atomR={7} tone="mixed" label="Polymer Bonds" />
          <NeuralNetGraph x={256} y={674} w={164} h={104} layers={[4, 4, 2]} label="Latent Feature DAG" />
          <WaveDiagram x={486} y={678} w={175} h={96} mode="damping" label="Coupled Resonance" />
          <MiniMathShape x={718} y={672} w={140} h={106} kind="contours" label="Gradient ∇L(θ) Contours" />
          <SpectralAperture x={918} y={672} w={245} h={106} variant="heatmap" label="Wide Spectral Interferogram" />
          <SpectralAperture x={1226} y={668} w={184} h={114} variant="starburst" label="Emission Starburst #2" />
          <MiniMathShape x={1468} y={672} w={122} h={106} kind="spiral" label="Limit Cycle (x, ẋ)" />
          <WaveDiagram x={1646} y={678} w={204} h={96} mode="telemetry" label="SCADA Frequency Nadir" />
          <MiniMathShape x={1908} y={674} w={144} h={104} kind="orbitals" label="Eigen Density Shells" />
          <MiniMathShape x={2105} y={674} w={165} h={104} kind="svd" label="Kernel Factor U·Σ" />

          {/* ---------------- ROW 5: HYBRID ML & QUANTUM BAND (10 PANELS) ---------------- */}
          <CrystalSphere cx={140} cy={918} r={48} rings={2} atomR={5.5} tone="teal" label="Electron Cluster" />
          <CanopyInfoBox
            x={248}
            y={866}
            w={165}
            h={104}
            title="Commutation Algebra"
            lines={["[x̂, p̂] = iħ", "σₓσᵧ = iσ_z", "Tr(ρ²) ≤ 1 (Mixed)"]}
            tone="paper"
          />
          <CanopyInfoBox
            x={468}
            y={866}
            w={178}
            h={104}
            title="Postgres BRIN Partitions"
            lines={["pages_per_range = 64", "1s EMS/SCADA Rollups", "Sub-10ms Slice Query"]}
            tone="teal"
          />
          <CrystalSphere cx={756} cy={918} r={54} rings={3} atomR={5} tone="sky" label="Deep Crystal #4" />
          <QuantumCircuit
            x={870}
            y={868}
            w={195}
            h={102}
            rails={3}
            gates={[
              { rail: 0, col: 0, text: "f_t", tone: "sky" },
              { rail: 1, col: 1, text: "i_t", tone: "teal" },
              { rail: 2, col: 2, text: "o_t", tone: "coral" },
            ]}
            cnots={[{ col: 1, ctrl: 0, target: 1 }, { col: 2, ctrl: 1, target: 2 }]}
            label="LSTM Recurrent Gates"
          />
          <NeuralNetGraph x={1126} y={868} w={175} h={102} layers={[3, 4, 3, 1]} label="SARIMAX + XGB Bridge" />
          {/* CENTERPIECE: Hamiltonian & Theorists Core Sphere + Legend Card */}
          <ManifoldSphere cx={1376} cy={922} r={42} variant="bloch" label="Quantum Manifold" />
          <CanopyInfoBox
            x={1462}
            y={860}
            w={190}
            h={118}
            title="Ĥψ = Eψ · Operators"
            lines={["• Schrödinger Wave Eq.", "• Dirac Spinor Field", "• Pauli Exclusion Matrix", "• Feynman Path Integral", "• Bayes & Kalman Filter"]}
            tone="gold"
          />
          <WaveDiagram x={1704} y={870} w={190} h={96} mode="harmonics" label="Wavelet Filter Bank" />
          <SpectralAperture x={1948} y={856} w={215} h={124} variant="starburst" label="Hero Polar Burst #3" />
          <WaveDiagram x={2195} y={872} w={135} h={94} mode="decomp" label="Anomaly ±3σ" />

          {/* ---------------- ROW 6: BASE DERIVATION STRIP (9 PANELS) ---------------- */}
          <MiniMathShape x={115} y={1028} w={118} h={92} kind="hex" label="Graphene Ring" />
          <NeuralNetGraph x={305} y={1028} w={180} h={92} layers={[5, 3, 2, 3, 5]} label="VAE Bottleneck" />
          <SpectralAperture x={550} y={1028} w={225} h={92} variant="dispersion" label="Dispersion E(k)" />
          <MiniMathShape x={838} y={1028} w={136} h={92} kind="contours" label="Eigen Cone Manifold" />
          <WaveDiagram x={1036} y={1028} w={190} h={92} mode="decomp" label="Y_t = T_t + S_t + ε_t" />
          <WaveDiagram x={1285} y={1028} w={185} h={92} mode="telemetry" label="95% Conformal PI" />
          {/* State Morph: |Ψ0> -> CNOT -> |Ψ1> */}
          <g>
            <circle cx={1555} cy={1075} r={24} fill="url(#grad-sphere-sky)" stroke="currentColor" strokeWidth="1.2" />
            <line x1={1586} y1={1075} x2={1645} y2={1075} stroke="currentColor" strokeWidth="1.8" />
            <polygon points="1648,1075 1638,1070 1638,1080" fill="currentColor" />
            <circle cx={1678} cy={1075} r={24} fill="url(#grad-sphere-coral)" stroke="currentColor" strokeWidth="1.2" />
            <text x={1616} y={1036} textAnchor="middle" fontSize="12" fontWeight="700" fill="currentColor">
              |Ψ₀⟩ → CNOT → |Ψ₁⟩
            </text>
          </g>
          <MiniMathShape x={1756} y={1026} w={162} h={94} kind="tree" label="XGBoost Leaf Splits" />
          <MiniMathShape x={1986} y={1028} w={155} h={92} kind="svd" label="SVD Factor U·Σ·Vᵀ" />
        </CanopyGroup>

        {/* ================================================================ */}
        {/* 3. LOWER DIALOGUE STAGE: "What are you thinking about?" / Vibing */}
        {/* ================================================================ */}

        {/* Ascending thought-cloud puffs from Chad into Canopy */}
        <g className="meme-cloud" strokeWidth="2.4" strokeLinecap="round">
          <circle cx="1878" cy="1264" r="14" />
          <path d="M1894 1236 C1884 1234 1882 1220 1892 1214 C1894 1202 1912 1202 1916 1212 C1928 1212 1932 1228 1922 1234 C1914 1240 1900 1240 1894 1236 Z" />
          <path d="M1924 1192 C1910 1188 1908 1170 1922 1162 C1926 1146 1952 1146 1958 1160 C1974 1160 1980 1180 1966 1190 C1954 1198 1934 1198 1924 1192 Z" />
        </g>

        {/* Dialogue Headlines */}
        <g textAnchor="middle" fill="currentColor" className="meme-ink">
          <text x="640" y="1238" fontSize="42" fontWeight="800">
            What are you
          </text>
          <text x="640" y="1286" fontSize="42" fontWeight="800">
            thinking about?
          </text>
          <path
            d="M645 1296 Q642 1320 632 1334"
            stroke="currentColor"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
          />

          <text x="1710" y="1238" fontSize="42" fontWeight="800">
            Oh I&apos;m just
          </text>
          <text x="1710" y="1286" fontSize="42" fontWeight="800">
            vibing.
          </text>
          <path
            d="M1745 1296 Q1756 1318 1764 1334"
            stroke="currentColor"
            strokeWidth="2.6"
            fill="none"
            strokeLinecap="round"
          />
        </g>

        {/* Left Sketched Character (Woman asking) */}
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Hair back mass */}
          <path
            d="M548 1480 C524 1420 538 1344 606 1336 C672 1328 712 1378 706 1448 C702 1478 692 1495 676 1506 Z"
            className="meme-hair"
            strokeWidth="2.8"
          />
          {/* Floral Blue Dress & Collar */}
          <path
            d="M522 1624 L548 1528 C562 1504 590 1498 618 1498 C646 1498 682 1506 696 1532 L724 1624 Z"
            className="meme-dress"
            strokeWidth="2.8"
          />
          {/* Collar trim + button placket */}
          <path d="M582 1502 Q618 1540 656 1502" fill="none" stroke="currentColor" className="meme-ink" strokeWidth="2.4" />
          <line x1="619" y1="1522" x2="619" y2="1622" stroke="currentColor" className="meme-ink" strokeWidth="2.2" />
          {/* Floral pattern dots on dress */}
          {[
            [565, 1554],
            [594, 1572],
            [560, 1598],
            [648, 1548],
            [676, 1578],
            [644, 1602],
          ].map(([fx, fy], idx) => (
            <g key={idx}>
              <circle cx={fx} cy={fy} r="5.5" className="meme-dress-flower" opacity="0.9" />
              <circle cx={fx} cy={fy} r="2.2" className="meme-fill-gold" />
            </g>
          ))}
          {/* Neck */}
          <path d="M594 1478 L594 1508 Q619 1522 642 1508 L642 1478 Z" className="meme-skin" strokeWidth="2.4" />
          {/* Head & Profile */}
          <path
            d="M586 1368 C578 1408 584 1456 608 1478 C628 1494 674 1486 688 1458 C698 1438 696 1402 686 1372 C672 1344 606 1342 586 1368 Z"
            className="meme-skin"
            strokeWidth="2.8"
          />
          {/* Front Blonde Bangs & Hair Lines */}
          <path
            d="M582 1372 C606 1358 638 1350 662 1366 C642 1384 614 1396 594 1434 C582 1460 572 1492 558 1504 C544 1468 552 1404 582 1372 Z"
            className="meme-hair"
            strokeWidth="2.6"
          />
          {/* Eyes, Eyebrows, Nose, Mouth */}
          <path d="M636 1394 Q650 1388 662 1394" fill="none" stroke="currentColor" className="meme-ink" strokeWidth="2.2" />
          <path d="M674 1394 Q684 1388 692 1394" fill="none" stroke="currentColor" className="meme-ink" strokeWidth="2.2" />
          <ellipse cx="650" cy="1406" rx="7" ry="4" className="meme-fill-paper" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="652" cy="1406" r="2.6" className="meme-fill-ink" />
          <ellipse cx="682" cy="1406" rx="5.5" ry="3.8" className="meme-fill-paper" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="684" cy="1406" r="2.2" className="meme-fill-ink" />
          <path d="M674 1412 L680 1428 L670 1432" fill="none" stroke="currentColor" className="meme-ink" strokeWidth="2.2" />
          <path d="M652 1450 Q668 1452 678 1448" fill="none" stroke="currentColor" className="meme-ink" strokeWidth="2.2" />
        </g>

        {/* Right Sketched Character (Calm Chad Vibing) */}
        <g strokeLinecap="round" strokeLinejoin="round">
          {/* Athletic Shoulders & Dark Tank Top */}
          <path
            d="M1672 1624 L1686 1510 C1704 1488 1732 1480 1762 1480 L1824 1490 C1864 1504 1888 1554 1884 1624 Z"
            className="meme-chad-top"
            strokeWidth="2.8"
          />
          {/* Muscular Sketch Arm Contour */}
          <path
            d="M1794 1518 C1824 1514 1848 1538 1848 1574 C1848 1598 1838 1612 1832 1624 L1776 1624 C1772 1588 1776 1546 1794 1518 Z"
            className="meme-skin"
            strokeWidth="2.6"
          />
          {/* Small Gold Emblem on Chest */}
          <path d="M1714 1532 L1714 1548 M1708 1538 L1720 1538" className="meme-stroke-gold" strokeWidth="2.4" />
          {/* Neck */}
          <path d="M1726 1456 L1726 1496 L1794 1496 L1788 1444 Z" className="meme-skin" strokeWidth="2.6" />
          {/* Side Profile Face */}
          <path
            d="M1696 1358 L1678 1396 L1694 1404 L1690 1424 L1702 1438 L1714 1468 L1784 1464 L1798 1406 C1804 1368 1776 1344 1734 1344 C1712 1344 1702 1350 1696 1358 Z"
            className="meme-skin"
            strokeWidth="2.8"
          />
          {/* Swept Blonde Hair */}
          <path
            d="M1696 1364 C1694 1336 1734 1326 1778 1338 C1806 1348 1812 1384 1796 1412 C1788 1392 1776 1378 1756 1374 C1732 1370 1712 1370 1696 1364 Z"
            className="meme-hair"
            strokeWidth="2.8"
          />
          {/* Textured Beard */}
          <path
            d="M1692 1418 C1688 1446 1694 1474 1720 1482 C1748 1488 1778 1466 1784 1436 C1774 1420 1756 1412 1736 1424 C1718 1434 1702 1426 1692 1418 Z"
            className="meme-beard"
            strokeWidth="2.4"
          />
          {/* Crisp beard sketch hatching strokes */}
          <path
            d="M1704 1442 L1706 1468 M1718 1446 L1720 1474 M1734 1444 L1734 1474 M1750 1438 L1748 1468 M1766 1432 L1762 1458"
            stroke="currentColor"
            className="meme-ink"
            strokeWidth="1.4"
            opacity="0.7"
          />
          {/* Calm Stoic Eye & Brow */}
          <path d="M1694 1382 L1722 1380" stroke="currentColor" className="meme-ink" strokeWidth="2.6" />
          <line x1="1700" y1="1392" x2="1716" y2="1392" stroke="currentColor" className="meme-ink" strokeWidth="2.2" />
          {/* Ear */}
          <path d="M1768 1396 C1778 1392 1782 1414 1770 1418" fill="none" stroke="currentColor" className="meme-ink" strokeWidth="2" />
        </g>
      </svg>

      <figcaption className={tokens.overrides["about-meme-caption"]}>
        <span>
          <Trans
            en="Field Note · Quiet surface, busy engineering mind — BESS telemetry, econometrics, quantum circuits & neural pipelines."
            km="កំណត់ហេតុ · ភាពស្ងប់ស្ងាត់ខាងក្រៅ និងគំនិតវិស្វកម្មខាងក្នុង — ទិន្នន័យ BESS ម៉ូដែលសេដ្ឋកិច្ច និងប្រព័ន្ធ ML។"
          />
        </span>
        <span>4K Vector Sketch · 60 Panels</span>
      </figcaption>
    </figure>
  );
}
