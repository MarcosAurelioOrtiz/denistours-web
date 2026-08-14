import type { Metadata } from "next";
import "./globals.scss";
import Header from "@/components/Header/Header";

export const metadata: Metadata = {
  title: "DenisTours | Agencia de Viajes en Oaxaca",
  description: "Descubre Oaxaca con expertos locales. Tours guiados, transporte y experiencias personalizadas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}