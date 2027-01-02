import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./phone.css";

export const metadata: Metadata = {
  title: "Our Love Story",
  description: "A scrapbook timeline of Shivam & Gauri — swipe through our memories.",
  applicationName: "Our Love Story",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Our Story" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#f8eee5",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}