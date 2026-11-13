import { GoogleAnalytics } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const gaId = process.env.GOOGLE_ANALYTICS_ID;

// Public pages only. The admin is never measured: its URLs and page titles
// would leak content names into analytics, and its traffic is not audience.
export function SiteAnalytics() {
  return (
    <>
      <Analytics />
      <SpeedInsights />
      {gaId ? <GoogleAnalytics gaId={gaId} /> : null}
    </>
  );
}
