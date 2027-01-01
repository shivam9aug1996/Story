import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "A Little More Us",
  description: "A little collection of the moments that became our forever.",
  applicationName: "A Little More Us",
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Our Story" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#17111b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}