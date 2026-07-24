import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "KEOPS Delivery",
  description: "Delivery de comida de Avaré",
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
