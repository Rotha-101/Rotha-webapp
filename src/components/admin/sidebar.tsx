import {
  BadgeCheck,
  BookOpen,
  BookmarkCheck,
  BriefcaseBusiness,
  CircleHelp,
  Code2,
  FileText,
  Globe,
  GraduationCap,
  History,
  Images,
  KeyRound,
  Layers,
  LayoutDashboard,
  MessageSquareQuote,
  Newspaper,
  ShieldCheck,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";

import { AdminNavLink } from "@/components/admin/admin-nav-link";
import { Icon } from "@/components/primitives/icon";
import type { Permission } from "@/lib/auth/permissions";
import type { Capabilities } from "@/lib/auth/permissions";
import * as tokens from "@/design/tokens";

interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly icon: LucideIcon;
  readonly permission?: Permission;
}

const GROUPS: readonly { readonly heading: string; readonly items: readonly NavItem[] }[] = [
  {
    heading: "Overview",
    items: [{ href: "/admin", label: "Dashboard", icon: LayoutDashboard }],
  },
  {
    heading: "Knowledge & Learning",
    items: [
      { href: "/admin/research", label: "Research papers", icon: FileText, permission: "content:write" },
      { href: "/admin/articles", label: "Articles", icon: BookOpen, permission: "content:write" },
      { href: "/admin/tutorials", label: "Tutorials", icon: Code2, permission: "content:write" },
      { href: "/admin/courses", label: "Short courses", icon: GraduationCap, permission: "content:write" },
      { href: "/admin/news", label: "Tech news", icon: Newspaper, permission: "content:write" },
      { href: "/admin/resources", label: "Resources", icon: BookmarkCheck, permission: "content:write" },
    ],
  },
  {
    heading: "Portfolio & Bio",
    items: [
      { href: "/admin/profile", label: "Profile & page copy", icon: UserRound },
      { href: "/admin/projects", label: "Projects", icon: BriefcaseBusiness },
      { href: "/admin/experience", label: "Experience", icon: History },
      { href: "/admin/testimonials", label: "Testimonials", icon: MessageSquareQuote },
      { href: "/admin/faq", label: "FAQ", icon: CircleHelp },
      { href: "/admin/tech", label: "Tech stack", icon: Layers },
      { href: "/admin/trust", label: "Client logos", icon: BadgeCheck },
      { href: "/admin/media", label: "Media library", icon: Images },
    ],
  },
  {
    heading: "Administration",
    items: [
      { href: "/admin/audit", label: "Activity logs", icon: ShieldCheck, permission: "users:manage" },
      { href: "/admin/settings", label: "SEO settings", icon: Globe, permission: "settings:write" },
      { href: "/admin/users", label: "Users", icon: Users, permission: "users:manage" },
      { href: "/admin/account", label: "My account", icon: KeyRound },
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
