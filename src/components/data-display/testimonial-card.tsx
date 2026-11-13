import { Avatar } from "@/components/primitives/avatar";
import { Card } from "@/components/primitives/card";
import { Text } from "@/components/primitives/text";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import type { Testimonial } from "@/content/types";

export type TestimonialCardProps = {
  testimonial: Testimonial;
};

export function TestimonialCard({ testimonial }: TestimonialCardProps) {
  const { name, title, quote, avatar } = testimonial;

  const itemKm =
    TRANSLATIONS.km.testimonials.items[testimonial.id] ??
    (name.toLowerCase().includes("capred")
      ? TRANSLATIONS.km.testimonials.items.capred
      : TRANSLATIONS.km.testimonials.items["australian-embassy"]);

  return (
    // p-6 over the surface's p-8: DESIGN.md's testimonial card is the same
    // surface at smaller padding, and twMerge lets the later class win.
    <Card
      surface="muted"
      as="figure"
      className="group flex h-full flex-col justify-between gap-6 p-7 transition-all duration-300"
    >
      <Text as="blockquote" variant="body-md" className="text-pretty">
        “<Trans en={quote} km={itemKm?.quote ?? quote} />”
      </Text>

      <figcaption className="flex items-center gap-3 pt-2">
        <Avatar source={avatar} />
        <span className="flex flex-col">
          <Text as="span" variant="title-sm">
            {name}
          </Text>
          <Text as="span" variant="body-sm" tone="body">
            <Trans en={title} km={itemKm?.title ?? title} />
          </Text>
        </span>
      </figcaption>
    </Card>
  );
}
