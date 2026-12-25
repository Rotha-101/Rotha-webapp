import {
  BookIcon,
  BookmarkIcon,
  BriefcaseIcon,
  CodeIcon,
  FileIcon,
  GlobeIcon,
  HistoryIcon,
  HomeIcon,
  ImageIcon,
  KeyIcon,
  NoteIcon,
  PeopleIcon,
  PersonIcon,
  QuestionIcon,
  QuoteIcon,
  ShieldCheckIcon,
  StackIcon,
  VerifiedIcon,
  type Icon as PrimerIcon,
} from "@primer/octicons-react";

import { AdminNavLink } from "@/components/admin/admin-nav-link";
import { Icon } from "@/components/primitives/icon";
import type { Permission } from "@/lib/auth/permissions";
import type { Capabilities } from "@/lib/auth/permissions";
import * as tokens from "@/design/tokens";

interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly icon: PrimerIcon;
  readonly permission?: Permission;
}

const GROUPS: readonly { readonly heading: string; readonly items: readonly NavItem[] }[] = [
  {
    heading: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: HomeIcon }],
  },
  {
    heading: "Knowledge & Learning",
    items: [
      { href: "/admin/research", label: "Research papers", icon: FileIcon, permission: "content:write" },
      { href: "/admin/articles", label: "Articles", icon: BookIcon, permission: "content:write" },
      { href: "/admin/tutorials", label: "Tutorials", icon: CodeIcon, permission: "content:write" },
      { href: "/admin/news", label: "Tech news", icon: NoteIcon, permission: "content:write" },
      { href: "/admin/resources", label: "Resources", icon: BookmarkIcon, permission: "content:write" },
    ],
  },
  {
    heading: "Portfolio & Bio",
    items: [
      { href: "/admin/profile", label: "Profile & page copy", icon: PersonIcon },
      { href: "/admin/appearance", label: "Appearance & layout", icon: ImageIcon },
      { href: "/admin/services", label: "Services", icon: StackIcon },
      { href: "/admin/projects", label: "Projects", icon: BriefcaseIcon },
      { href: "/admin/experience", label: "Experience", icon: HistoryIcon },
      { href: "/admin/testimonials", label: "Testimonials", icon: QuoteIcon },
      { href: "/admin/faq", label: "FAQ", icon: QuestionIcon },
      { href: "/admin/tech", label: "Tech stack", icon: StackIcon },
      { href: "/admin/trust", label: "Client logos", icon: VerifiedIcon },
      { href: "/admin/media", label: "Media library", icon: ImageIcon },
    ],
  },
  {
    heading: "Administration",
    items: [
      { href: "/admin/audit", label: "Activity logs", icon: ShieldCheckIcon, permission: "users:manage" },
      { href: "/admin/settings", label: "SEO settings", icon: GlobeIcon, permission: "settings:write" },
      { href: "/admin/users", label: "Users", icon: PeopleIcon, permission: "users:manage" },
      { href: "/admin/account", label: "My account", icon: KeyIcon },
    ],
  },
];

/** The admin navigation, filtered by what this user may open. Hiding is a
 *  convenience — the pages and actions enforce the same permissions. */
export function AdminNav({ can }: { can: Capabilities }) {
  return (
    <nav aria-label="Admin" className="flex flex-col gap-6">
      {GROUPS.map((group) => {
        const items = group.items.filter((item) => !item.permission || can[item.permission]);
        if (!items.length) return null;
        return (
          <div key={group.heading} className="flex flex-col gap-1">
            <p className={tokens.overrides["admin-nav-heading"]}>{group.heading}</p>
            <ul role="list" className="flex flex-col gap-1">
              {items.map((item) => (
                <li key={item.href}>
                  <AdminNavLink href={item.href}>
                    <Icon icon={item.icon} />
                    {item.label}
                  </AdminNavLink>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
}
