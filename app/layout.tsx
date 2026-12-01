import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tutor Ai — Historia del Derecho",
  description: "Asistente de estudio en Historia del Derecho.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="bg-black font-sans text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  );
}
