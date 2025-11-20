import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/config/services";
import Link from "next/link";
import Image from "next/image";
import { Clock, Check } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Conoce todos nuestros servicios de lavado a domicilio en Santo Domingo: lavado de autos, fachadas, canaletas, ventanales y car detailing premium.",
};

export default function ServiciosPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold font-display mb-4">
              Nuestros Servicios
            </h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              Servicios profesionales de limpieza a domicilio con la más alta
              calidad
            </p>
          </div>
        </section>

        {/* Servicios Detallados */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-16">
              {Object.values(services).map((service) => (
                <div
                  key={service.id}
                  className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
                >
                  <div className={`${service.id === "car-detailing" || service.id === "canaletas-ventanales" ? "lg:order-2" : ""}`}>
                    <div className="relative h-64 lg:h-96 rounded-2xl overflow-hidden shadow-lg">
                      <Image
                        src={service.image}
                        alt={service.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                  <div className={`${service.id === "car-detailing" || service.id === "canaletas-ventanales" ? "lg:order-1" : ""}`}>
                    <div className="text-5xl mb-4">{service.icon}</div>
                    <h2 className="text-3xl font-bold font-display mb-4">
                      {service.name}
                    </h2>
                    <p className="text-lg text-gray-600 mb-6">
                      {service.description}
                    </p>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Clock className="h-5 w-5" />
                        <span>{service.duration / 60} horas</span>
                      </div>
                      <div className="text-2xl font-bold text-primary">
                        {service.price}
                      </div>
                    </div>
                    <div className="space-y-2 mb-6">
                      <div className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-secondary-soft" />
                        <span>Profesionales certificados</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-secondary-soft" />
                        <span>Equipos de última generación</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Check className="h-5 w-5 text-secondary-soft" />
                        <span>Productos ecológicos</span>
                      </div>
                    </div>
                    <Button asChild variant="primary" size="lg">
                      <Link href={`/reservar?service=${service.id}`}>
                        Reservar Ahora
                      </Link>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold font-display mb-4">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Contáctanos y te ayudaremos a encontrar el servicio perfecto para
              ti
            </p>
            <Button asChild variant="primary" size="lg">
              <Link href="/contacto">Contáctanos</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

