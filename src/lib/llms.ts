import { CAPABILITIES } from "@/content/capabilities";
import type { RichParagraph } from "@/content/types";
import type { SiteData } from "@/lib/cms/mappers";
import { formatRichText } from "@/lib/cms/rich-text";
import { formatRange } from "@/lib/duration";

// Everything here derives from the same CMS snapshot the page renders (plus the
// code-owned capabilities), so an admin edit updates /llms.txt on the same
// revalidation with no second place to keep in sync.
export function buildLlmsTxt(data: SiteData, now: Date): string {
  const { site, work, experience, tech, about, testimonials, faq } = data;
  const absolute = (path: string): string => new URL(path, site.url).toString();
  const flattenRich = (paragraph: RichParagraph): string => formatRichText(paragraph);

  const lines: string[] = [
    `# ${site.name} — ${site.jobTitle}`,
    "",
    `> ${site.description}`,
    "",
    `- Website: ${site.url}`,
    `- Email: ${site.email}`,
    `- Phone: ${site.phoneLabel}`,
    `- Location: ${site.locationLabel}`,
    `- Availability: ${site.availability.label}`,
    "",
    "## Services",
    "",
  ];

  for (const item of CAPABILITIES.items) {
    lines.push(`- **${item.title}** — ${item.body}`);
  }

  lines.push("", "## Work", "", `${work.header.subhead ?? ""}`, "");
  for (const project of work.projects) {
    lines.push(
      `- **${project.name}** (${project.href}): ${project.description} Role: ${project.role} Stack: ${project.stack.join(", ")}.`,
    );
  }

  lines.push("", "## Experience", "");
  for (const role of experience.roles) {
    lines.push(
      `### ${role.company} — ${role.position} (${formatRange(role.startISO, role.endISO, now)})`,
      "",
    );
    for (const bullet of role.bullets) {
      lines.push(`- ${bullet}`);
    }
    lines.push("");
  }

  lines.push("## Tools", "");
  for (const group of tech.groups) {
    lines.push(
      `- **${group.title}**: ${group.items.map((item) => item.name).join(", ")}`,
    );
  }

  lines.push("", "## About", "");
  for (const paragraph of about.paragraphs) {
    lines.push(flattenRich(paragraph), "");
  }
  lines.push(`${about.quickBitsLead} ${about.quickBits.join("; ")}.`);

  lines.push("", "## Recognition", "");
  for (const item of testimonials.items) {
    lines.push(`- "${item.quote}" — ${item.name}, ${item.title}`);
  }

  lines.push("", "## FAQ");
  for (const item of faq.items) {
    lines.push("", `### ${item.question}`, "", item.answer);
  }

  lines.push(
    "",
    "## Links",
    "",
    `- [CV (PDF)](${absolute(site.cv.href)})`,
    ...site.social.map((link) => `- [${link.label}](${link.href})`),
    `- [Sitemap](${absolute("/sitemap.xml")})`,
    "",
  );

  return lines.join("\n");
}
