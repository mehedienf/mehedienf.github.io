import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mehadi Anam Nerjhor | Full Stack Software Developer",
  description:
    "Portfolio of Mehadi Anam Nerjhor — Full Stack Software Developer specializing in Next.js, React, Flutter, and scalable cloud applications.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bitcount+Single:wght@100..900&family=Exo+2:ital,wght@0,400..800;1,400..800&family=Orbitron:wght@500..800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
