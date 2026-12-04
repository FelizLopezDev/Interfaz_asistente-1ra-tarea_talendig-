import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Laws tutor Ai — Historia del Derecho",
  description: "Asistente de estudio en Historia del Derecho.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="bg-white font-sans text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
