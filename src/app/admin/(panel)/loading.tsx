import * as tokens from "@/design/tokens";
import { cn } from "@/lib/cn";

// Shown while an admin page's data loads during navigation.
export default function AdminLoading() {
  return (
    <div role="status" aria-label="Loading" className="flex flex-col gap-6">
      <div className={cn(tokens.overrides["skeleton"], "h-10 w-64")} />
      <div className={cn(tokens.overrides["skeleton"], "h-48 w-full")} />
      <div className={cn(tokens.overrides["skeleton"], "h-32 w-full")} />
    </div>
  );
}
