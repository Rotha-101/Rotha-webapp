// The whole permission model. Pure, so it is unit-tested directly and shared
// by server actions (the real gate), pages, and the UI (which hides what a
// role cannot do — hiding is convenience, never security).

export type Role = "admin" | "editor";

export type Permission =
  | "content:write"
  | "content:delete"
  | "media:write"
  | "media:delete"
  | "settings:write"
  | "users:manage"
  | "account:self";

const MATRIX: Readonly<Record<Role, ReadonlySet<Permission>>> = {
  editor: new Set<Permission>(["content:write", "media:write", "account:self"]),
  admin: new Set<Permission>([
    "content:write",
    "content:delete",
    "media:write",
    "media:delete",
    "settings:write",
    "users:manage",
    "account:self",
  ]),
};

export function can(role: Role, permission: Permission): boolean {
  return MATRIX[role]?.has(permission) ?? false;
}

export type Capabilities = Readonly<Record<Permission, boolean>>;

const ALL: readonly Permission[] = [
  "content:write",
  "content:delete",
  "media:write",
  "media:delete",
  "settings:write",
  "users:manage",
  "account:self",
];

/** Plain booleans for client components, computed on the server. */
export function capabilitiesFor(role: Role): Capabilities {
  return Object.fromEntries(ALL.map((p) => [p, can(role, p)])) as Capabilities;
}
