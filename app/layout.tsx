import type { Metadata } from "next";
import { coupleName, heroPhotos } from "./site-content";
import "./globals.css";

export const metadata: Metadata = {
  title: `${coupleName} | Our Wedding`,
  description: `Celebrate with ${coupleName}. Find wedding details and share your memories.`,
  icons: { icon: "/monogram" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href={heroPhotos[0].src} as="image" fetchPriority="high" />
        <link
          rel="preload"
          href="/fonts/parisienne-normal-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/cormorant-garamond-italic-400-500.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
