import { Avatar } from "@/components/primitives/avatar";
import { Card } from "@/components/primitives/card";
import { Text } from "@/components/primitives/text";
import { Trans } from "@/components/primitives/trans";
import { TRANSLATIONS } from "@/content/translations";
import type { Testimonial } from "@/content/types";
import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

const TESTIMONIAL_VARIANTS = [
  tokens.overrides["testimonial-card-teal"],
  tokens.overrides["testimonial-card-sky"],
  tokens.overrides["testimonial-card-gold"],
] as const;

export type TestimonialCardProps = {
  testimonial: Testimonial;
  index?: number;
};

export function TestimonialCard({
  testimonial,
  index = 0,
}: TestimonialCardProps) {
  const { name, title, quote, avatar } = testimonial;

  const itemKm =
    TRANSLATIONS.km.testimonials.items[testimonial.id] ??
    (name.toLowerCase().includes("capred")
      ? TRANSLATIONS.km.testimonials.items.capred
      : TRANSLATIONS.km.testimonials.items["australian-embassy"]);

  const variantClass =
    TESTIMONIAL_VARIANTS[index % TESTIMONIAL_VARIANTS.length];

  return (
    <Card
      surface="muted"
      as="figure"
      className={cn(
        "group flex h-full flex-col justify-between gap-6 p-7",
        variantClass,
      )}
    >
      <div className="flex flex-col gap-4">
        <span
          aria-hidden="true"
          className={tokens.overrides["testimonial-quote-stamp"]}
        >
          “
        </span>
        <Text as="blockquote" variant="body-md" className="text-pretty">
          <Trans en={quote} km={itemKm?.quote ?? quote} />
        </Text>
      </div>

      <figcaption
        className={cn(
          "flex items-center gap-3.5 pt-4",
          tokens.overrides["testimonial-divider"],
        )}
      >
        <span className={tokens.overrides["testimonial-avatar"]}>
          <Avatar source={avatar} />
        </span>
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
