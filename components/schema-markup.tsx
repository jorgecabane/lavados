import { siteConfig } from "@/config/site";
import { services } from "@/config/services";

export function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    description:
      "Servicios profesionales de lavado a domicilio en Santo Domingo. Lavado de autos, fachadas, canaletas y ventanales.",
    image: `${process.env.NEXT_PUBLIC_SITE_URL || "https://lavados.cl"}/og-image.jpg`,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Santo Domingo",
      addressRegion: "Valparaíso",
      addressCountry: "CL",
      streetAddress: siteConfig.address,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: "-33.6375", // Coordenadas aproximadas de Santo Domingo
      longitude: "-71.6258",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: siteConfig.businessHours.days.map((day) => {
          const dayMap: Record<string, string> = {
            lunes: "Monday",
            martes: "Tuesday",
            miércoles: "Wednesday",
            jueves: "Thursday",
            viernes: "Friday",
            sábado: "Saturday",
            domingo: "Sunday",
          };
          return dayMap[day] || day;
        }),
        opens: siteConfig.businessHours.start,
        closes: siteConfig.businessHours.end,
      },
    ],
    priceRange: "$$",
    areaServed: {
      "@type": "City",
      name: "Santo Domingo",
    },
    sameAs: [
      siteConfig.social.whatsapp ? `https://wa.me/${siteConfig.social.whatsapp.replace(/[^0-9]/g, "")}` : null,
    ].filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema() {
  const serviceSchemas = Object.values(services).map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    serviceType: service.name,
    description: service.description,
    provider: {
      "@type": "LocalBusiness",
      name: siteConfig.name,
    },
    areaServed: {
      "@type": "City",
      name: "Santo Domingo",
    },
    offers: {
      "@type": "Offer",
      price: service.price,
      priceCurrency: "CLP",
    },
  }));

  return (
    <>
      {serviceSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://lavados.cl",
    logo: `${process.env.NEXT_PUBLIC_SITE_URL || "https://lavados.cl"}/logo.png`,
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      contactType: "customer service",
      areaServed: "CL",
      availableLanguage: "Spanish",
    },
    sameAs: [
      siteConfig.social.whatsapp ? `https://wa.me/${siteConfig.social.whatsapp.replace(/[^0-9]/g, "")}` : null,
    ].filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

