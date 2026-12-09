import type { Metadata, Viewport } from "next";
import { IntroOverlay } from "@/components/IntroOverlay";
import { fontVariables } from "@/lib/fonts";
import { asset } from "@/lib/assets";
import { INTRO_BOOT_SCRIPT } from "@/lib/intro-boot";
import { site } from "@/lib/site";
import "./globals.css";

// SEO defaults from Framer site settings (docs/site-map.md → SEO and metadata).
export const metadata: Metadata = {
  // Absolute base for share-image URLs: NEXT_PUBLIC_SITE_URL if set (e.g. a custom domain), else the
  // Vercel production domain, else localhost in development.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  ),
  title: { default: site.title, template: `%s · ${site.title}` },
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    images: [{ url: asset("XW6ou7yhLSOYHUZ0djzZRZbQ9II.png").src, width: 2400, height: 1260 }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  icons: {
    icon: [
      { url: asset("nFqjJq15zYcnYoDOsi4FqLZReIY.png").src, media: "(prefers-color-scheme: light)" },
      { url: asset("RMWbn4qkAYjoBbQmzJJLMZcLsvE.png").src, media: "(prefers-color-scheme: dark)" },
    ],
    apple: asset("YOhRS4v8nTaxvKt4yIyeo86U.png").src,
  },
};

export const viewport: Viewport = {
  themeColor: "#F7FCFF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // data-intro is set by the boot script before first paint → suppress the attribute mismatch
    <html lang="en" className={fontVariables} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="min-h-dvh bg-light-blue">
        {/*
          Intro boot script: decides before first paint whether the loading intro plays (once per session).
          Emitted as raw server HTML so the browser runs it while parsing, before anything paints.
          (next/script "beforeInteractive" only queues inline scripts until Next's runtime loads,
          and a React <script> element triggers a client warning.) React hydrates the wrapper's
          innerHTML untouched, so it never re-renders the script.
        */}
        <div hidden dangerouslySetInnerHTML={{ __html: `<script>${INTRO_BOOT_SCRIPT}</script>` }} />
        <IntroOverlay />
        {children}
      </body>
    </html>
  );
}
