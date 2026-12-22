import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { DESCRIPTION, PRODUCT } from "@/lib/brand";
import "./globals.css";

// One friendly geometric typeface for the whole site.
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL || "http://localhost:3010"),
  title: { default: `${PRODUCT} · The AI learning platform`, template: `%s · ${PRODUCT}` },
  description: DESCRIPTION,
  // Tells the Dark Reader extension to leave the page as designed (it is already dark).
  other: { "darkreader-lock": "true" },
  openGraph: {
    title: `${PRODUCT} · The AI learning platform`,
    description: DESCRIPTION,
    images: [{ url: "/art-v5/hero-scene.webp", width: 1400, height: 1001 }],
    type: "website",
  },
};

// The site is designed dark: tell browsers so they draw scrollbars and form controls to match.
export const viewport: Viewport = { themeColor: "#0d1020", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
