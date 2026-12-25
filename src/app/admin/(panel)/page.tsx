import {
  LinkExternalIcon,
  PlusIcon,
} from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import { Text } from "@/components/primitives/text";
import * as tokens from "@/design/tokens";
import { requireUser } from "@/lib/auth/dal";
import { can } from "@/lib/auth/permissions";
import { availabilityWarnings, getDashboard } from "@/lib/cms/admin-queries";
import { cn } from "@/lib/cn";
import { formatAuditTimestamp, formatBytes } from "@/lib/cms/format";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser("/admin");
  const [
    {
      counts,
      bytes,
      recent,
      auditEventsTotal,
      failedLogins7d,
      platformChecks,
      recordDistribution,
    },
    warnings,
  ] = await Promise.all([getDashboard(), availabilityWarnings()]);

  const maxRecordCount = Math.max(...recordDistribution.map((r) => r.count), 1);

  return (
    <div className="flex w-full flex-col gap-8">
      {/* Top Welcome & Overview Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1">
          <Text as="h1" variant="display-sm">
            Dashboard Overview
          </Text>
          <Text variant="body-md" className="text-pretty">
            Welcome back, {user.name} · Real-time telemetry, record distribution, and audit trail.
          </Text>
        </div>
        <div className="flex items-center gap-3">
          <span className={tokens.overrides["badge-code"]}>
            {new Date().toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
          <Button variant="secondary" asChild>
            <NextLink href="/" target="_blank" rel="noopener noreferrer">
              Live site
              <Icon icon={LinkExternalIcon} />
            </NextLink>
          </Button>
        </div>
      </div>

      {/* Row 1: Four Main Metric Cards */}
      <section aria-label="Key system metrics">
        <ul role="list" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <li>
            <NextLink
              href="/admin/users"
              className={cn(
                tokens.overrides["admin-panel"],
                tokens.overrides["button-secondary-hover"],
                tokens.overrides["focus-ring"],
                "flex h-full flex-col justify-between gap-3 p-5",
              )}
            >
              <div className="flex items-center justify-between">
                <span className={tokens.overrides["stat-label-upper"]}>ACCOUNTS</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className={tokens.overrides["stat-value"]}>
                  {counts.users + counts.disabledUsers}
                </span>
                <span className={tokens.overrides["stat-subtext"]}>
                  {counts.users} active · {counts.disabledUsers} disabled
                </span>
              </div>
            </NextLink>
          </li>

          <li>
            <NextLink
              href="/admin/projects"
              className={cn(
                tokens.overrides["admin-panel"],
                tokens.overrides["button-secondary-hover"],
                tokens.overrides["focus-ring"],
                "flex h-full flex-col justify-between gap-3 p-5",
              )}
            >
              <div className="flex items-center justify-between">
                <span className={tokens.overrides["stat-label-upper"]}>SITES & PROJECTS</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className={tokens.overrides["stat-value"]}>{counts.projects}</span>
                <span className={tokens.overrides["stat-subtext"]}>
                  {counts.featuredProjects} featured · {counts.projects - counts.featuredProjects} published
                </span>
              </div>
            </NextLink>
          </li>

          <li>
            <div
              className={cn(
                tokens.overrides["admin-panel"],
                "flex h-full flex-col justify-between gap-3 p-5",
              )}
            >
              <div className="flex items-center justify-between">
                <span className={tokens.overrides["stat-label-upper"]}>AUDIT EVENTS</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className={tokens.overrides["stat-value-amber"]}>
                  {auditEventsTotal.toLocaleString()}
                </span>
                <span className={tokens.overrides["stat-subtext"]}>
                  {failedLogins7d} refused in 7 days
                </span>
              </div>
            </div>
          </li>

          <li>
            <div
              className={cn(
                tokens.overrides["admin-panel"],
                "flex h-full flex-col justify-between gap-3 p-5",
              )}
            >
              <div className="flex items-center justify-between">
                <span className={tokens.overrides["stat-label-upper"]}>PLATFORM CHECKS</span>
              </div>
              <div className="flex flex-col gap-1">
                <span className={tokens.overrides["stat-value"]}>
                  {platformChecks.passed}/{platformChecks.total}
                </span>
                <span className={tokens.overrides["stat-subtext"]}>
                  Database, storage, auth & API ready
                </span>
              </div>
            </div>
          </li>
        </ul>
      </section>

      {/* Row 2: Action Buttons Bar */}
      <section aria-label="Quick actions" className="flex flex-wrap items-center gap-2">
        <NextLink href="/admin/projects/new" className={tokens.overrides["quick-action-pill"]}>
          <Icon icon={PlusIcon} />
          New project
        </NextLink>
        <NextLink href="/admin/media" className={tokens.overrides["quick-action-pill"]}>
          <Icon icon={PlusIcon} />
          Upload media
        </NextLink>
        <NextLink href="/admin/experience/new" className={tokens.overrides["quick-action-pill"]}>
          <Icon icon={PlusIcon} />
          New role
        </NextLink>
        {can(user.role, "users:manage") ? (
          <NextLink href="/admin/users/new" className={tokens.overrides["quick-action-pill"]}>
            <Icon icon={PlusIcon} />
            New account
          </NextLink>
        ) : null}
        <NextLink href="/admin/tech/items/new" className={tokens.overrides["quick-action-pill"]}>
          <Icon icon={PlusIcon} />
          New tech item
        </NextLink>
        <NextLink href="/admin/testimonials/new" className={tokens.overrides["quick-action-pill"]}>
          <Icon icon={PlusIcon} />
          New testimonial
        </NextLink>
        <NextLink href="/admin/faq/new" className={tokens.overrides["quick-action-pill"]}>
          <Icon icon={PlusIcon} />
          New FAQ
        </NextLink>
        <NextLink href="/admin/trust/new" className={tokens.overrides["quick-action-pill"]}>
          <Icon icon={PlusIcon} />
          New client logo
        </NextLink>
      </section>

      {/* Row 3: Two-Column Section ("Where the records are" & "Needs attention") */}
      <section aria-label="System status & distribution" className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column (7 cols): Where the records are */}
        <div className={cn(tokens.overrides["admin-panel"], "flex flex-col gap-6 lg:col-span-7")}>
          <div className="flex flex-col gap-1">
            <Text as="h2" variant="title-md">
              Where the records are
            </Text>
            <p className={tokens.overrides["card-meta"]}>
              Within your reach. The audit trail is counted above — it is append-only and would flatten every other bar.
            </p>
          </div>

          <ul role="list" className="flex flex-col gap-4">
            {recordDistribution.map((item) => {
              const pct = Math.max(8, Math.round((item.count / maxRecordCount) * 100));
              return (
                <li key={item.label} className="flex items-center gap-4">
                  <NextLink
                    href={item.href}
                    className={cn(tokens.overrides["contact-link"], "w-36 shrink-0 truncate")}
                  >
                    {item.label}
                  </NextLink>
                  <div className={cn(tokens.overrides["bar-track"], "flex-1")}>
                    <div
                      className={tokens.overrides["bar-fill"]}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <span className={cn(tokens.overrides["card-meta"], tokens.overrides["count-strong"], "w-8 text-right")}>
                    {item.count}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right Column (5 cols): Needs attention */}
        <div className={cn(tokens.overrides["admin-panel"], "flex flex-col justify-between gap-6 lg:col-span-5")}>
          <div className="flex flex-col gap-4">
            <Text as="h2" variant="title-md">
              Needs attention
            </Text>

            <div className="flex flex-col gap-3">
              {/* Alert Item 1: Security / Failed Sign-ins */}
              <div className={tokens.overrides["attention-card"]}>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className={tokens.overrides["badge-warning"]}>WARNING</span>
                    <span className={tokens.overrides["label"]}>
                      {failedLogins7d} failed sign-ins in 7 days
                    </span>
                  </div>
                  <p className={tokens.overrides["field-hint"]}>
                    Within your reach of the audit trail.
                  </p>
                </div>
                <Button variant="secondary" asChild className="shrink-0">
                  <NextLink href="/admin/account">Review</NextLink>
                </Button>
              </div>

              {/* Alert Item 2: Media Storage */}
              <div className={tokens.overrides["attention-card"]}>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className={tokens.overrides["badge-info"]}>INFO</span>
                    <span className={tokens.overrides["label"]}>
                      {counts.unused} unused assets · {formatBytes(bytes)}
                    </span>
                  </div>
                  <p className={tokens.overrides["field-hint"]}>
                    Repeated refusals from one account are how probing shows up.
                  </p>
                </div>
                <Button variant="secondary" asChild className="shrink-0">
                  <NextLink href="/admin/media">Review</NextLink>
                </Button>
              </div>

              {/* Alert Item 3: System / Availability Warning */}
              {warnings.length ? (
                <div className={tokens.overrides["attention-card"]}>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <span className={tokens.overrides["badge-warning"]}>MISMATCH</span>
                      <span className={tokens.overrides["label"]}>Availability wording</span>
                    </div>
                    <p className={tokens.overrides["field-hint"]}>
                      {warnings[0]}
                    </p>
                  </div>
                  <Button variant="secondary" asChild className="shrink-0">
                    <NextLink href="/admin/profile">Review</NextLink>
                  </Button>
                </div>
              ) : null}
            </div>
          </div>

          <p className={tokens.overrides["field-hint"]}>
            Every item is a count from a live query, limited to what your account may read.
          </p>
        </div>
      </section>

      {/* Row 4: Full-Width Recent Record Changes / Audit Trail Table */}
      <section aria-label="Recent record changes" className={tokens.overrides["admin-panel"]}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col gap-1">
            <Text as="h2" variant="title-md">
              Recent record changes
            </Text>
            <p className={tokens.overrides["card-meta"]}>
              Chronological log of system mutations, access events, and content updates.
            </p>
          </div>
          <Button variant="text-link" asChild>
            <NextLink href="/admin/audit">
              Full audit trail
              <Icon icon={LinkExternalIcon} />
            </NextLink>
          </Button>
        </div>

        <div className="w-full overflow-x-auto">
          <table className={tokens.overrides["table"]}>
            <thead>
              <tr className={tokens.overrides["table-head"]}>
                <th scope="col" className={tokens.overrides["table-cell"]}>WHEN</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>ACTION</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>RECORD</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>CHANGE DETAILS</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>BY</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>RESULT</th>
              </tr>
            </thead>
            <tbody>
              {recent.map((row, idx) => (
                <tr key={`${row.href}-${row.updated_at}-${idx}`} className={tokens.overrides["table-row"]}>
                  <td className={cn(tokens.overrides["table-cell"], tokens.overrides["card-meta"], tokens.overrides["table-cell-mono"], "whitespace-nowrap")}>
                    {formatAuditTimestamp(row.updated_at)}
                  </td>
                  <td className={cn(tokens.overrides["table-cell"], tokens.overrides["table-cell-strong"], "whitespace-nowrap")}>
                    {row.action}
                  </td>
                  <td className={tokens.overrides["table-cell"]}>
                    <span className={tokens.overrides["badge-code"]}>
                      {row.record}
                    </span>
                  </td>
                  <td className={tokens.overrides["table-cell"]}>
                    <NextLink
                      href={row.href}
                      className={cn(tokens.overrides["contact-link"], "line-clamp-1")}
                    >
                      {row.label}
                    </NextLink>
                  </td>
                  <td className={cn(tokens.overrides["table-cell"], tokens.overrides["card-meta"], "whitespace-nowrap")}>
                    {row.editor}
                  </td>
                  <td className={tokens.overrides["table-cell"]}>
                    <span
                      className={
                        row.result === "SUCCESS"
                          ? tokens.overrides["badge-success"]
                          : tokens.overrides["badge-warning"]
                      }
                    >
                      {row.result}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
