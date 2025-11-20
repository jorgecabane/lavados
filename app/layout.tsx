import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/site";
import { LocalBusinessSchema, ServiceSchema, OrganizationSchema } from "@/components/schema-markup";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} | Lavado Profesional a Domicilio`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "Servicios profesionales de lavado a domicilio en Santo Domingo. Lavado de autos, fachadas, canaletas y ventanales. Car detailing premium. Reserva tu cita ahora.",
  keywords: [
    "lavado de auto santo domingo",
    "car detailing santo domingo",
    "lavado de autos a domicilio santo domingo",
    "lavado de fachada santo domingo",
    "lavado de canaletas santo domingo",
    "limpieza de ventanales santo domingo",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://lavados.cl",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | Lavado Profesional a Domicilio`,
    description:
      "Servicios profesionales de lavado a domicilio en Santo Domingo. Reserva tu cita ahora.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | Lavado Profesional a Domicilio`,
    description:
      "Servicios profesionales de lavado a domicilio en Santo Domingo.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${poppins.variable}`}>
      <body className="antialiased">
        <LocalBusinessSchema />
        <ServiceSchema />
        <OrganizationSchema />
        {children}
      </body>
    </html>
  );
}

