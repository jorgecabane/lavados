import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import Image from "next/image";
import { Shield, Sparkles, Check, Star, Users, Award } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce más sobre Lavados a Domicilio Santo Domingo. Profesionales certificados con años de experiencia en servicios de limpieza.",
};

export default function NosotrosPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen">
        {/* Hero */}
        <section className="bg-gradient-to-br from-primary to-secondary text-white py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold font-display mb-4">
              Sobre Nosotros
            </h1>
            <p className="text-xl text-gray-100 max-w-2xl mx-auto">
              Profesionales comprometidos con la excelencia en cada servicio
            </p>
          </div>
        </section>

        {/* Historia */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold font-display mb-6 text-center">
                Nuestra Historia
              </h2>
              <div className="prose prose-lg mx-auto">
                <p className="text-lg text-gray-600 mb-4">
                  {siteConfig.name} nació con la visión de ofrecer servicios de
                  limpieza profesional de la más alta calidad directamente en
                  tu hogar o lugar de trabajo. Desde nuestros inicios, nos
                  hemos comprometido a brindar un servicio excepcional que
                  supere las expectativas de nuestros clientes.
                </p>
                <p className="text-lg text-gray-600 mb-4">
                  Con años de experiencia en el rubro, hemos perfeccionado
                  nuestras técnicas y procesos para garantizar resultados
                  impecables en cada trabajo. Nuestro equipo está formado por
                  profesionales certificados que comparten nuestra pasión por la
                  excelencia.
                </p>
                <p className="text-lg text-gray-600">
                  Hoy, somos reconocidos en Santo Domingo por nuestra
                  puntualidad, profesionalismo y compromiso con la satisfacción
                  del cliente. Cada servicio que realizamos es una oportunidad
                  para demostrar nuestro compromiso con la calidad.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Misión y Visión */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card>
                <div className="p-6">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-2xl font-bold font-display mb-4">
                    Nuestra Misión
                  </h3>
                  <p className="text-gray-600">
                    Proporcionar servicios de limpieza profesional de la más alta
                    calidad, superando las expectativas de nuestros clientes
                    mediante el uso de técnicas avanzadas, productos ecológicos
                    y un equipo altamente capacitado.
                  </p>
                </div>
              </Card>
              <Card>
                <div className="p-6">
                  <div className="text-4xl mb-4">🌟</div>
                  <h3 className="text-2xl font-bold font-display mb-4">
                    Nuestra Visión
                  </h3>
                  <p className="text-gray-600">
                    Ser la empresa líder en servicios de limpieza a domicilio
                    en Santo Domingo, reconocida por nuestra excelencia,
                    innovación y compromiso con la satisfacción del cliente y el
                    cuidado del medio ambiente.
                  </p>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Valores */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold font-display mb-12 text-center">
              Nuestros Valores
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {[
                {
                  icon: Shield,
                  title: "Calidad",
                  description:
                    "Nos comprometemos a entregar resultados excepcionales en cada servicio.",
                },
                {
                  icon: Users,
                  title: "Profesionalismo",
                  description:
                    "Nuestro equipo está altamente capacitado y certificado.",
                },
                {
                  icon: Sparkles,
                  title: "Innovación",
                  description:
                    "Utilizamos equipos y técnicas de última generación.",
                },
                {
                  icon: Check,
                  title: "Puntualidad",
                  description:
                    "Respetamos tu tiempo y llegamos cuando lo prometemos.",
                },
                {
                  icon: Award,
                  title: "Excelencia",
                  description:
                    "Buscamos la perfección en cada detalle de nuestro trabajo.",
                },
                {
                  icon: Star,
                  title: "Satisfacción",
                  description:
                    "Tu satisfacción es nuestra prioridad número uno.",
                },
              ].map((value, idx) => (
                <Card key={idx}>
                  <div className="p-6 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                      <value.icon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                    <p className="text-gray-600">{value.description}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold font-display mb-4">
              ¿Listo para trabajar con nosotros?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Reserva tu servicio ahora y experimenta la diferencia
            </p>
            <Button asChild variant="outline" size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/reservar">Reservar Ahora</Link>
            </Button>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

