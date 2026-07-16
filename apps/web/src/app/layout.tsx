import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aprende Node",
  description: "Proyecto formativo para aprender Node.js construyendo una app real.",
};

type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

