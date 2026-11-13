import sharp from "sharp";

async function createProjectImage(filename, title, subtitle, tag, metrics, accentColor) {
  const cardsSvg = metrics.map((m, i) => `
    <g transform="translate(${120 + i * 245}, 320)">
      <rect width="220" height="120" rx="12" fill="#1e293b" stroke="#334155" stroke-width="1" />
      <text x="20" y="45" font-family="system-ui, sans-serif" font-size="14" font-weight="500" fill="#94a3b8">${m.label}</text>
      <text x="20" y="85" font-family="system-ui, sans-serif" font-size="24" font-weight="700" fill="${m.color || '#38bdf8'}">${m.val}</text>
    </g>
  `).join("");

  const svg = `
  <svg width="1200" height="675" viewBox="0 0 1200 675" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0f172a" />
        <stop offset="100%" stop-color="#1e293b" />
      </linearGradient>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#334155" stroke-width="1" stroke-opacity="0.3"/>
      </pattern>
    </defs>
    
    <rect width="1200" height="675" fill="url(#bg)" />
    <rect width="1200" height="675" fill="url(#grid)" />
    
    <!-- Top pill -->
    <rect x="80" y="70" width="180" height="36" rx="18" fill="#1e293b" stroke="${accentColor}" stroke-width="1.5" />
    <text x="170" y="93" font-family="system-ui, sans-serif" font-size="13" font-weight="600" fill="${accentColor}" text-anchor="middle">${tag}</text>
    
    <!-- Title and Subtitle -->
    <text x="80" y="160" font-family="system-ui, sans-serif" font-size="44" font-weight="700" fill="#f8fafc">${title}</text>
    <text x="80" y="205" font-family="system-ui, sans-serif" font-size="20" fill="#94a3b8">${subtitle}</text>
    
    <!-- Decorative Graphic Box -->
    <rect x="80" y="260" width="1040" height="340" rx="16" fill="#090d16" fill-opacity="0.85" stroke="#334155" stroke-width="1" />
    
    <!-- Metrics Cards -->
    ${cardsSvg}
    
    <!-- Status footer inside container -->
    <text x="120" y="540" font-family="system-ui, sans-serif" font-size="16" fill="#64748b">Chea Rotha · Data Science &amp; Machine Learning Portfolio</text>
  </svg>
  `;
  
  await sharp(Buffer.from(svg)).png().toFile("src/assets/images/work/" + filename);
  console.log("Generated: src/assets/images/work/" + filename);
}

await Promise.all([
  createProjectImage("laptop-price.png", "Laptop Price Prediction", "Regression &amp; SVR Machine Learning Pipeline", "MACHINE LEARNING", [
    { label: "Primary Model", val: "SVR &amp; RF", color: "#10b981" },
    { label: "Evaluation Metric", val: "R² = 0.89", color: "#38bdf8" },
    { label: "Features Extracted", val: "18 Specs", color: "#f59e0b" },
    { label: "Stack", val: "Scikit-Learn", color: "#a855f7" }
  ], "#10b981"),
  createProjectImage("tourism-forecast.png", "Forecasting Tourism in Cambodia", "Time Series Modeling &amp; Trend Analysis", "TIME SERIES", [
    { label: "Forecasting Models", val: "SARIMA &amp; LSTM", color: "#38bdf8" },
    { label: "Analysis Window", val: "2015 – 2024", color: "#10b981" },
    { label: "Trend Detection", val: "Post-COVID Rec.", color: "#f59e0b" },
    { label: "Frameworks", val: "Prophet · PyFlux", color: "#a855f7" }
  ], "#38bdf8"),
  createProjectImage("crop-yield.png", "Crop Yield Prediction &amp; Rec.", "Agri-Data Analysis &amp; Decision Recommendation", "DATA SCIENCE", [
    { label: "Algorithms", val: "XGBoost · RF", color: "#f59e0b" },
    { label: "Key Inputs", val: "Soil &amp; Weather", color: "#10b981" },
    { label: "Output System", val: "Crop Selection", color: "#38bdf8" },
    { label: "Environment", val: "Jupyter &amp; Pandas", color: "#a855f7" }
  ], "#f59e0b"),
  createProjectImage("hotel-db.png", "Hotel Reservation System DB", "Relational Database Design &amp; Normalization", "DATABASE SYSTEM", [
    { label: "Engine", val: "MySQL &amp; SQL", color: "#a855f7" },
    { label: "Core Entities", val: "6 Relations", color: "#38bdf8" },
    { label: "Normalization", val: "3NF Compliant", color: "#10b981" },
    { label: "Key Workflows", val: "Booking &amp; Billing", color: "#f59e0b" }
  ], "#a855f7")
]);

