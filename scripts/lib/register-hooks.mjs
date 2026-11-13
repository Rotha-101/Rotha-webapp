// Loaded with `node --import ./scripts/lib/register-hooks.mjs <script.ts>`.
//
// Lets plain Node (native TypeScript type stripping, no tsx) import modules
// under src/ the way the Next build does:
//   - "@/x/y" resolves to src/x/y(.ts|.tsx|/index.ts), like tsconfig's paths;
//   - extensionless relative imports in project files get the same probe;
//   - image imports (the content files' screenshots and logos) load as
//     { src: <absolute file path>, width: 0, height: 0 } — the seed reads the
//     real file and measures it with sharp, so the zeros are never used.
// node_modules resolution is untouched.
import { existsSync, statSync } from "node:fs";
import { registerHooks } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = fileURLToPath(new URL("../..", import.meta.url));
const SRC = join(ROOT, "src");
const IMAGE_EXT = /\.(png|jpe?g|webp|gif|svg)$/i;
const PROBES = ["", ".ts", ".tsx", "/index.ts", "/index.tsx"];

const NODE_MODULES = join(ROOT, "node_modules");
const isProjectFile = (p) => p.startsWith(ROOT) && !p.startsWith(NODE_MODULES);

function probe(base) {
  for (const suffix of PROBES) {
    const candidate = base + suffix;
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const hit = probe(join(SRC, specifier.slice(2)));
      if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true };
    }
    if (
      specifier.startsWith(".") &&
      context.parentURL?.startsWith("file:") &&
      isProjectFile(fileURLToPath(context.parentURL))
    ) {
      const hit = probe(join(dirname(fileURLToPath(context.parentURL)), specifier));
      if (hit) return { url: pathToFileURL(hit).href, shortCircuit: true };
    }
    return nextResolve(specifier, context);
  },
  load(url, context, nextLoad) {
    if (url.startsWith("file:") && IMAGE_EXT.test(url)) {
      const path = fileURLToPath(url);
      return {
        format: "module",
        shortCircuit: true,
        source: `export default ${JSON.stringify({ src: path, width: 0, height: 0 })};`,
      };
    }
    return nextLoad(url, context);
  },
});
