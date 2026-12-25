import { FilterIcon, SearchIcon } from "@primer/octicons-react";
import type { Metadata } from "next";
import NextLink from "next/link";

import { AccessDenied, PageHeader } from "@/components/admin/page-header";
import { Button } from "@/components/primitives/button";
import { Icon } from "@/components/primitives/icon";
import * as tokens from "@/design/tokens";
import { requirePagePermission } from "@/lib/auth/dal";
import { listAuditLogs } from "@/lib/cms/admin-queries";
import { formatAuditTimestamp } from "@/lib/cms/format";
import { cn } from "@/lib/cn";

export const metadata: Metadata = { title: "Activity Logs" };

interface PageProps {
  searchParams: Promise<{
    search?: string;
    module?: string;
    page?: string;
  }>;
}

export default async function AuditLogsPage({ searchParams }: PageProps) {
  const { allowed } = await requirePagePermission("users:manage", "/admin/audit");
  if (!allowed) return <AccessDenied />;

  const { search = "", module = "all", page = "1" } = await searchParams;
  const currentPage = Math.max(1, parseInt(page, 10) || 1);
  const limit = 25;
  const offset = (currentPage - 1) * limit;

  const { logs, total } = await listAuditLogs({
    search,
    module,
    limit,
    offset,
  });

  const totalPages = Math.max(1, Math.ceil(total / limit));

  const MODULES = [
    { value: "all", label: "All Modules" },
    { value: "auth", label: "Authentication" },
    { value: "projects", label: "Projects" },
    { value: "experience", label: "Experience" },
    { value: "testimonials", label: "Testimonials" },
    { value: "faq", label: "FAQ" },
    { value: "tech", label: "Tech Stack" },
    { value: "trust", label: "Client Logos" },
    { value: "media", label: "Media Library" },
    { value: "settings", label: "Settings" },
  ];

  return (
    <div className="flex w-full flex-col gap-6">
      <PageHeader
        title="Activity Logs & Audit Trail"
        description="Immutable chronological record of administrative actions, authentication attempts, and system mutations."
      />

      {/* Filter and Search Bar */}
      <section aria-label="Audit filters" className={tokens.overrides["admin-panel"]}>
        <form method="GET" className="flex flex-wrap items-center gap-4">
          <div className="relative flex-1 min-w-64">
            <span className={cn("pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3", tokens.overrides["card-meta"])}>
              <Icon icon={SearchIcon} />
            </span>
            <input
              type="search"
              name="search"
              defaultValue={search}
              placeholder="Search by user, action, details, or module..."
              className={cn(tokens.overrides["input"], "pl-9")}
            />
          </div>

          <div className="flex items-center gap-2">
            <span className={tokens.overrides["card-meta"]}>
              <Icon icon={FilterIcon} />
            </span>
            <select
              name="module"
              defaultValue={module}
              className={tokens.overrides["input"]}
            >
              {MODULES.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                </option>
              ))}
            </select>
          </div>

          <Button variant="secondary" type="submit">
            Apply filter
          </Button>
          {(search || module !== "all") ? (
            <Button variant="text-link" asChild>
              <NextLink href="/admin/audit">Reset</NextLink>
            </Button>
          ) : null}
        </form>
      </section>

      {/* Table Section */}
      <section aria-label="Audit logs table" className={tokens.overrides["admin-panel"]}>
        <div className="mb-4 flex items-center justify-between">
          <p className={tokens.overrides["card-meta"]}>
            Showing <strong>{logs.length}</strong> of <strong>{total}</strong> records
          </p>
          <span className={tokens.overrides["badge-code"]}>
            Append-Only Audit Engine
          </span>
        </div>

        <div className="w-full overflow-x-auto">
          <table className={tokens.overrides["table"]}>
            <thead>
              <tr className={tokens.overrides["table-head"]}>
                <th scope="col" className={tokens.overrides["table-cell"]}>WHEN</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>USER</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>ACTION</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>MODULE</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>CHANGE SUMMARY</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>IP / CLIENT</th>
                <th scope="col" className={tokens.overrides["table-cell"]}>RESULT</th>
              </tr>
            </thead>
            <tbody>
              {logs.length === 0 ? (
                <tr>
                  <td colSpan={7} className={cn(tokens.overrides["table-cell"], tokens.overrides["card-meta"], "py-8 text-center")}>
                    No audit records match your query.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className={tokens.overrides["table-row"]}>
                    <td className={cn(tokens.overrides["table-cell"], tokens.overrides["card-meta"], tokens.overrides["table-cell-mono"], "whitespace-nowrap")}>
                      {formatAuditTimestamp(log.createdAt)}
                    </td>
                    <td className={cn(tokens.overrides["table-cell"], tokens.overrides["table-cell-strong"], "whitespace-nowrap")}>
                      {log.userName}
                    </td>
                    <td className={tokens.overrides["table-cell"]}>
                      <span className={tokens.overrides["badge-code"]}>
                        {log.action}
                      </span>
                    </td>
                    <td className={tokens.overrides["table-cell"]}>
                      <span className="capitalize">{log.module}</span>
                    </td>
                    <td className={tokens.overrides["table-cell"]}>
                      <div className="flex flex-col gap-0.5">
                        <span className={tokens.overrides["label"]}>{log.changeSummary}</span>
                        {log.recordId ? (
                          <span className={cn(tokens.overrides["field-hint"], tokens.overrides["table-cell-mono"])}>
                            ID: {log.recordId.slice(0, 8)}…
                          </span>
                        ) : null}
                      </div>
                    </td>
                    <td className={cn(tokens.overrides["table-cell"], tokens.overrides["card-meta"], tokens.overrides["table-cell-mono"], "whitespace-nowrap")}>
                      {log.ip || "internal"}
                    </td>
                    <td className={tokens.overrides["table-cell"]}>
                      <span
                        className={
                          log.status === "SUCCESS"
                            ? tokens.overrides["badge-success"]
                            : log.status === "DENIED"
                            ? tokens.overrides["badge-warning"]
                            : tokens.overrides["badge-info"]
                        }
                      >
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination controls */}
        {totalPages > 1 ? (
          <div className={cn("mt-6 flex items-center justify-between pt-4", tokens.overrides["hairline-top"])}>
            <span className={tokens.overrides["card-meta"]}>
              Page {currentPage} of {totalPages}
            </span>
            <div className="flex items-center gap-2">
              {currentPage > 1 ? (
                <Button variant="secondary" asChild>
                  <NextLink
                    href={`/admin/audit?page=${currentPage - 1}${search ? `&search=${encodeURIComponent(search)}` : ""}${module !== "all" ? `&module=${module}` : ""}`}
                  >
                    Previous
                  </NextLink>
                </Button>
              ) : null}
              {currentPage < totalPages ? (
                <Button variant="secondary" asChild>
                  <NextLink
                    href={`/admin/audit?page=${currentPage + 1}${search ? `&search=${encodeURIComponent(search)}` : ""}${module !== "all" ? `&module=${module}` : ""}`}
                  >
                    Next
                  </NextLink>
                </Button>
              ) : null}
            </div>
          </div>
        ) : null}
      </section>
    </div>
  );
}
