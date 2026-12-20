import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "La Correspondencia de Santa | Buzón del Polo Norte",
  description:
    "Escribe tu carta a Santa Claus y recibe una postal navideña directo desde el taller del Polo Norte.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body className="font-sans text-[#fffaf0] antialiased selection:bg-amber-300 selection:text-stone-900">
        {children}
      </body>
    </html>
  );
}
