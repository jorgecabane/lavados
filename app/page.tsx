import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/config/services";
import { siteConfig } from "@/config/site";
import Link from "next/link";
import Image from "next/image";
import { Check, Star, Clock, Shield, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary via-primary-dark to-secondary py-20 sm:py-32 text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-display mb-6 text-balance">
                  Lavado Profesional a Domicilio en Santo Domingo
                </h1>
                <p className="text-xl mb-8 text-gray-100">
                  Servicios de calidad para tu auto, casa y más. Profesionales
                  certificados, equipos de última generación y productos
                  ecológicos.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild variant="primary" size="lg">
                    <Link href="/reservar">Reservar Servicio</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="bg-white/10 border-white text-white hover:bg-white hover:text-primary">
                    <Link href="/servicios">Ver Servicios</Link>
                  </Button>
                </div>
                <div className="mt-8 flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                    <span>4.9/5</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>✓ Más de 500 clientes satisfechos</span>
                  </div>
                </div>
              </div>
              <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
                  alt="Lavado profesional de autos"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Servicios Destacados */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">
                Nuestros Servicios
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Ofrecemos una amplia gama de servicios de limpieza profesional
                para mantener tu propiedad impecable.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {Object.values(services).map((service) => (
                <Card key={service.id} className="flex flex-col">
                  <div className="relative h-48 w-full">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      className="object-cover rounded-t-xl"
                    />
                  </div>
                  <CardHeader>
                    <div className="text-4xl mb-2">{service.icon}</div>
                    <CardTitle className="text-xl">{service.name}</CardTitle>
                    <CardDescription>{service.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-1 flex flex-col justify-end">
                    <div className="mb-4">
                      <p className="text-lg font-semibold text-primary">
                        {service.price}
                      </p>
                    </div>
                    <Button asChild variant="primary" className="w-full">
                      <Link href={`/reservar?service=${service.id}`}>
                        Reservar
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Por Qué Elegirnos */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">
                ¿Por Qué Elegirnos?
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                  <Shield className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Profesionales Certificados
                </h3>
                <p className="text-gray-600">
                  Nuestro equipo cuenta con certificación y años de experiencia
                  en el rubro.
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary/10 text-secondary mb-4">
                  <Sparkles className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Equipos de Última Generación
                </h3>
                <p className="text-gray-600">
                  Utilizamos tecnología avanzada para resultados superiores.
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-secondary-soft/10 text-secondary-soft mb-4">
                  <Check className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Productos Ecológicos
                </h3>
                <p className="text-gray-600">
                  Cuidamos el medio ambiente con productos biodegradables y
                  seguros.
                </p>
              </div>
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-tertiary/10 text-tertiary mb-4">
                  <Star className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  Garantía de Satisfacción
                </h3>
                <p className="text-gray-600">
                  Tu satisfacción es nuestra prioridad. Garantizamos calidad en
                  cada servicio.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Proceso de Trabajo */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">
                Cómo Funciona
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-8 max-w-5xl mx-auto">
              {[
                { step: "1", title: "Reserva Online", desc: "Selecciona servicio y fecha" },
                { step: "2", title: "Confirmación", desc: "Recibe confirmación inmediata" },
                { step: "3", title: "Llegada", desc: "Llegamos a tu domicilio" },
                { step: "4", title: "Servicio", desc: "Trabajo profesional" },
                { step: "5", title: "Listo", desc: "Pago y satisfacción" },
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary text-white font-bold text-lg mb-4">
                    {item.step}
                  </div>
                  <h3 className="font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonios */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">
                Lo Que Dicen Nuestros Clientes
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  name: "María González",
                  service: "Lavado de Autos Full",
                  rating: 5,
                  comment:
                    "Excelente servicio, muy profesionales y puntuales. Mi auto quedó impecable.",
                  image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
                },
                {
                  name: "Carlos Rodríguez",
                  service: "Car Detailing Premium",
                  rating: 5,
                  comment:
                    "El detailing premium valió cada peso. Mi auto se ve como nuevo. Altamente recomendado.",
                  image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150",
                },
                {
                  name: "Ana Martínez",
                  service: "Lavado de Fachadas",
                  rating: 5,
                  comment:
                    "Quedé impresionada con el resultado. La fachada de mi casa quedó como nueva.",
                  image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150",
                },
              ].map((testimonial, idx) => (
                <Card key={idx}>
                  <CardHeader>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="relative w-12 h-12 rounded-full overflow-hidden">
                        <Image
                          src={testimonial.image}
                          alt={testimonial.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <p className="text-sm text-gray-500">
                          {testimonial.service}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">&ldquo;{testimonial.comment}&rdquo;</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Intermedio */}
        <section className="py-20 bg-gradient-to-r from-primary to-secondary text-white">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">
              ¿Listo para tener tu auto o casa impecable?
            </h2>
            <p className="text-xl mb-8 text-gray-100">
              Reserva tu cita ahora y disfruta de un servicio profesional de
              calidad.
            </p>
            <Button asChild variant="outline" size="lg" className="bg-white text-primary hover:bg-gray-100">
              <Link href="/reservar">Reserva tu Cita Ahora</Link>
            </Button>
          </div>
        </section>

        {/* Zona de Cobertura */}
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold font-display mb-4">
              Zona de Cobertura
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Atendemos en toda la comuna de Santo Domingo y alrededores.
            </p>
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-primary/10 text-primary rounded-full font-semibold">
              <Check className="h-5 w-5" />
              Servicio en todo Santo Domingo
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

