import fs from "node:fs";
import path from "node:path";

const dir = "src/assets/images/tech";

const logos = {
  "python.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
    <path fill="#3776AB" d="M11.914 0C5.82 0 6.203 2.656 6.203 2.656l.006 2.75h5.816v.826H3.88s-3.88-.44-3.88 5.794c0 6.233 3.39 6.02 3.39 6.02h2.023v-2.84s-.11-3.39 3.33-3.39h5.728v-.85s.508-5.78-2.557-5.78zm-2.09 1.834c.54 0 .978.438.978.978 0 .54-.438.978-.978.978-.54 0-.978-.438-.978-.978 0-.54.438-.978.978-.978z"/>
    <path fill="#FFD43B" d="M12.086 24c6.094 0 5.71-2.656 5.71-2.656l-.006-2.75H11.974v-.826h8.145s3.88.44 3.88-5.794c0-6.233-3.39-6.02-3.39-6.02h-2.023v2.84s.11 3.39-3.33 3.39H9.528v.85s-.508 5.78 2.558 5.78zm2.09-1.834c-.54 0-.978-.438-.978-.978 0-.54.438-.978.978-.978.54 0 .978.438.978.978 0 .54-.438.978-.978.978z"/>
  </svg>`,
  
  "postgresql.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
    <path fill="#4169E1" d="M11.96 0c-4.47 0-8.1 3.63-8.1 8.1 0 2.82 1.45 5.3 3.66 6.74-.2.95-.5 2.15-1.12 3.51-.15.34.02.73.36.88.34.15.73-.02.88-.36.78-1.72 1.13-3.15 1.33-4.25 1-.27 1.95-.73 2.76-1.34 2.16 1.47 5.12 1.25 7.03-.66 2.07-2.07 2.22-5.3.45-7.55C17.65 1.83 14.88 0 11.96 0zm3.89 3.47c1.37 1.74 1.25 4.24-.35 5.84-1.6 1.6-4.1 1.72-5.84.35 1.81-2.45 3.74-4.38 6.19-6.19z"/>
  </svg>`,

  "scikit-learn.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
    <path fill="#F7931E" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16.5v-3.8l3.3 1.9-3.3 1.9zm-2-1.9L7.7 18.5l3.3-1.9v3.8zm0-9.8v3.8l-3.3-1.9 3.3-1.9zm2 1.9l3.3-1.9-3.3-1.9v3.8z"/>
    <circle cx="12" cy="12" r="3" fill="#3499CD"/>
  </svg>`,

  "tensorflow.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
    <path fill="#FF6F00" d="M12 1L2 6.77v10.46l4.3-2.48V8.62L12 5.34l5.7 3.28v6.13l4.3 2.48V6.77L12 1zm-1.08 7.37v14.1l-4.3-2.48V8.62l4.3 2.48zm2.16 0l4.3-2.48v11.37l-4.3 2.48V8.37z"/>
  </svg>`,

  "powerbi.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
    <rect x="2" y="10" width="4" height="12" rx="1" fill="#F2C811"/>
    <rect x="8" y="6" width="4" height="16" rx="1" fill="#F2C811"/>
    <rect x="14" y="2" width="4" height="20" rx="1" fill="#F2C811"/>
    <rect x="20" y="8" width="4" height="14" rx="1" fill="#F2C811"/>
  </svg>`,

  "docker.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
    <path fill="#2496ED" d="M13.98 11.08h-2.1v2.1h2.1v-2.1zm-2.6 0h-2.1v2.1h2.1v-2.1zm-2.6 0h-2.1v2.1h2.1v-2.1zm5.2-2.6h-2.1v2.1h2.1v-2.1zm-2.6 0h-2.1v2.1h2.1v-2.1zm-2.6 0h-2.1v2.1h2.1v-2.1zm7.8 2.6h-2.1v2.1h2.1v-2.1zm-5.2-2.6h-2.1v2.1h2.1v-2.1zm12.38 3.52c-.37-.24-.92-.32-1.38-.2-.36-1.5-1.57-2.6-3.08-2.73-.24 0-.48.02-.72.07-.15-.9-1.25-1.92-2.58-1.74l-.15.02V9.9H2.62c-.41 0-.74.33-.74.74v5.04c0 3.32 2.69 6.01 6.01 6.01 5.09 0 9.39-3.23 10.9-7.7.83-.06 1.84-.46 2.45-1.29.17-.23.17-.55-.02-.77z"/>
  </svg>`,

  "pandas.svg": `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
    <rect x="3" y="3" width="4" height="8" rx="1" fill="#150458"/>
    <rect x="9" y="7" width="4" height="14" rx="1" fill="#FFD43B"/>
    <rect x="15" y="3" width="4" height="12" rx="1" fill="#E70488"/>
    <circle cx="5" cy="17" r="2" fill="#150458"/>
    <circle cx="17" cy="19" r="2" fill="#E70488"/>
  </svg>`
};

for (const [file, content] of Object.entries(logos)) {
  fs.writeFileSync(path.join(dir, file), content.trim() + "\n");
  console.log("Wrote:", file);
}

