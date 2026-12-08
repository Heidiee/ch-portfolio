import type { Metadata, Viewport } from "next";
import { CustomCursor } from "@/components/CustomCursor";
import { fontVariables } from "@/lib/fonts";
import { asset } from "@/lib/assets";
import { site } from "@/lib/site";
import "./globals.css";

// SEO defaults from Framer site settings (docs/site-map.md → SEO and metadata).
export const metadata: Metadata = {
  // TODO: set to the production domain once known.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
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
    <html lang="en" className={fontVariables}>
      <body className="min-h-dvh bg-light-blue">
        {children}
        <CustomCursor />
      </body>
    </html>
  );
}
