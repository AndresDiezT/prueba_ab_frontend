import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { AppProviders } from "@/providers/app-providers";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Motion Manager",
  description: "Dashboard de gestión de vehículos para la prueba full stack.",
  icons: {
    icon: "/assets/Imagologo_motion.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full bg-slate-50 text-slate-950">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
