import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/context/CartContext";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Angel Jesús Pérez Velásquez | Ingeniero en Sistemas & Consultor TI",
  description:
    "Servicios profesionales de infraestructura, redes, soporte TI y desarrollo multiplataforma. Con más de 15 años de experiencia liderando soluciones tecnológicas.",
  keywords: [
    "Angel Perez",
    "Ingeniero de Sistemas",
    "AWS",
    "Soporte TI",
    "Chile",
    "Next.js",
    "Servidores",
    "Redes",
    "Ciberseguridad",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={montserrat.variable}>
      <body style={{ fontFamily: "var(--font-montserrat), 'Montserrat', system-ui, sans-serif" }}>
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
