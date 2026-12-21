import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell/site-shell";

export const metadata: Metadata = {
  title: "Bechedaw.com — Community Buy & Sell Marketplace in Bangladesh",
  description: "Discover pre-loved treasures, shop smarter, and give your unused items a new home with Bangladesh’s trusted community marketplace.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@600;700;800&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="flex min-h-full flex-col"><SiteShell>{children}</SiteShell></body>
    </html>
  );
}
