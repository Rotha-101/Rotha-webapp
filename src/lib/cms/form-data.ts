// FormData → nested plain object for zod. Pure.
//
//   name=Acme                  → { name: "Acme" }
//   stack=React&stack=Node     → { stack: ["React", "Node"] }   (repeated key)
//   primary.label=Hi           → { primary: { label: "Hi" } }   (dotted path)
//   lines.0.kind=prompt        → { lines: [{ kind: "prompt" }] } (numeric index)
//   stack[]=React              → { stack: ["React"] }            (forced array,
//                                 so a list with one entry is still a list)
//
// Files are skipped — upload actions read them directly. Keys starting with
// "$ACTION" are React's own bookkeeping and are dropped.

type Json = string | Json[] | { [key: string]: Json };

function assign(target: Record<string, Json> | Json[], path: string[], value: string) {
  let node: Record<string, Json> | Json[] = target;
  for (let i = 0; i < path.length; i++) {
    const key = path[i];
    const last = i === path.length - 1;
    const container = node as Record<string, Json>;
    if (last) {
      container[key] = value;
      return;
    }
    const nextIsIndex = /^\d+$/.test(path[i + 1]);
    if (container[key] === undefined || typeof container[key] === "string") {
      container[key] = nextIsIndex ? [] : {};
    }
    node = container[key] as Record<string, Json> | Json[];
  }
}

export function formDataToObject(formData: FormData): Record<string, unknown> {
  const out: Record<string, Json> = {};
  const arrays = new Map<string, string[]>();

  for (const [rawKey, value] of formData.entries()) {
    if (typeof value !== "string" || rawKey.startsWith("$ACTION")) continue;
    if (rawKey.endsWith("[]")) {
      const key = rawKey.slice(0, -2);
      arrays.set(key, [...(arrays.get(key) ?? []), value]);
      continue;
    }
    if (formData.getAll(rawKey).length > 1) {
      arrays.set(rawKey, formData.getAll(rawKey).filter((v): v is string => typeof v === "string"));
      continue;
    }
    assign(out, rawKey.split("."), value);
  }

  for (const [key, values] of arrays) {
    const path = key.split(".");
    let node: Record<string, Json> = out;
    for (const part of path.slice(0, -1)) {
      node[part] ??= {};
      node = node[part] as Record<string, Json>;
    }
    node[path[path.length - 1]] = values;
  }

  // Sparse arrays from removed rows (lines.0, lines.2) become dense.
  const compact = (value: Json): Json =>
    Array.isArray(value)
      ? value.filter((v) => v !== undefined).map(compact)
      : typeof value === "object"
        ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, compact(v)]))
        : value;

  return compact(out) as Record<string, unknown>;
}
