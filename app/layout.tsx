import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tío Maza Sneakers — Exclusive Streetwear",
  description: "Premium sneakers, apparel and accessories. Drops exclusivos. Consulta disponibilidad vía WhatsApp.",
  keywords: "streetwear, sneakers, tio maza, jordan, nike, supreme, chrome hearts, yeezy, bape, hellstar, denim tears",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
