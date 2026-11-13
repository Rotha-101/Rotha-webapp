// The accounts e2e:prepare creates in the e2e database. Test-only passwords.
export const E2E_USERS = {
  admin: { email: "admin@e2e.test", password: "e2e-admin-password-1", name: "Ada Admin", role: "admin" },
  editor: { email: "editor@e2e.test", password: "e2e-editor-password-1", name: "Eddie Editor", role: "editor" },
  locked: { email: "locked@e2e.test", password: "e2e-locked-password-1", name: "Lou Locked", role: "editor" },
} as const;
