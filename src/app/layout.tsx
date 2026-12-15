import type { Metadata, Viewport } from "next";
import { Josefin_Sans, Titillium_Web } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SocialRail } from "@/components/ui/SocialLinks";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SITE } from "@/data/site";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

const titillium = Titillium_Web({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "900"],
  variable: "--font-titillium",
  display: "swap",
});

const josefin = Josefin_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-josefin",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: { default: SITE.title, template: `%s | ${SITE.name}` },
  description: SITE.description,
  icons: { icon: "/tom.png", apple: "/tom.png" },
  openGraph: {
    title: SITE.title,
    description: SITE.description,
    type: "website",
    images: ["/images/profile.webp"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0c" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${titillium.variable} ${josefin.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-dvh flex-col overflow-x-hidden">
        <ThemeProvider>
          <Navbar />
          <SocialRail />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
