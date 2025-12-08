// app/layout.tsx
import type { Metadata } from "next";
import { Poppins, Roboto_Mono } from "next/font/google";
import "./globals.css";
import GoogleMapsProvider from "@/src/providers/GoogleMapsProvider";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-roboto-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aurora Delivery | Tu comida al instante",
  description:
    "Aurora Delivery te conecta con los mejores restaurantes y repartidores para entregar tus pedidos rápido, fácil y seguro.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>

      <body
        className={`${poppins.variable} ${robotoMono.variable} antialiased `}
        suppressHydrationWarning
      >
        {/* Ahora usamos nuestro componente cliente */}
        <GoogleMapsProvider>
          {children}
        </GoogleMapsProvider>
      </body>
    </html>
  );
}