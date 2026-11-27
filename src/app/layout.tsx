import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Harvey Trinity | A house for the ones who stayed",
  description:
    "Wine made at the foot of the Andes by a man who inherited nothing and made it his starting point. Prelude arrives in January 2027. Seven covenants follow.",
  icons: {
    icon: [
      { url: "/sites/moncalisse/img/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/sites/moncalisse/img/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/sites/moncalisse/img/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        {/* Adobe Fonts kit used by the source (termina + canto). */}
        <link rel="preconnect" href="https://use.typekit.net" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://use.typekit.net/ndv2qqe.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
