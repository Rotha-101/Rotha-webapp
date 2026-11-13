import type { Metadata, Viewport } from "next";

import { SITE } from "@/content/site";
import { getSiteData } from "@/lib/cms/public";

import { fontDisplay, fontKhmer, fontMono, fontSans } from "./fonts";
import "./globals.css";

// The shared document for both trees: the public site (app/(site)) and the
// admin (app/admin). One root layout rather than two, so the root 404 and
// global-error keep working without the experimental global-not-found, and
// moving between site and admin is a client navigation, not a full reload.
// Public chrome, JSON-LD and analytics live in (site)/layout.tsx.

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getSiteData();
  return {
    // Mandatory: alternates.canonical and openGraph.url below are relative, and
    // a relative metadata URL without a metadataBase is a build error.
    metadataBase: new URL(SITE.url),
    title: {
      default: site.title,
      template: site.titleTemplate,
    },
    description: site.description,
    keywords: [...site.keywords],
    applicationName: site.name,
    authors: [{ name: site.name, url: site.url }],
    creator: site.name,
    publisher: site.name,
    alternates: {
      canonical: "/",
      languages: {
        en: "/",
        km: "/",
      },
    },
    // No images key here or in twitter: the opengraph-image.tsx file
    // convention emits both and overrides whatever the object declares.
    openGraph: {
      type: "website",
      url: "/",
      // siteName is the brand, not the page title — otherwise a share card
      // prints the title twice.
      siteName: site.name,
      title: site.ogTitle,
      description: site.ogDescription,
      locale: site.locale,
    },
    twitter: {
      card: "summary_large_image",
      // Only with a real account: an empty handle would publish a broken tag.
      ...(site.twitterHandle ? { site: site.twitterHandle, creator: site.twitterHandle } : {}),
      title: site.twitterTitle,
      description: site.twitterDescription,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

// themeColor and colorScheme live here, not in metadata — deprecated there since
// Next 14, where they are silently dropped rather than erroring. Code-owned:
// themeColor is a design-system value, not editable copy.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSans.variable} ${fontMono.variable} ${fontKhmer.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var l=localStorage.getItem("portfolio_lang");if(l==="km"||l==="en"){document.documentElement.lang=l;}var t=localStorage.getItem("portfolio_theme");var dark=t==="dark"||(t!=="light"&&window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(dark){document.documentElement.classList.add("dark");document.documentElement.dataset.theme="dark";document.documentElement.style.colorScheme="dark";}else{document.documentElement.classList.remove("dark");document.documentElement.dataset.theme="light";document.documentElement.style.colorScheme="light";}}catch(e){}})();`,
          }}
        />
      </head>
      <body className="flex min-h-full flex-col bg-white dark:bg-black font-sans text-neutral-600 dark:text-neutral-400">
        {children}
      </body>
    </html>
  );
}
