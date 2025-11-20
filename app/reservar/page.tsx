"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { services, getServiceById, type ServiceId } from "@/config/services";
import { siteConfig } from "@/config/site";
import { formatDate, formatDateTime } from "@/lib/utils";
import { CheckCircle, Loader2 } from "lucide-react";

type Step = "service" | "date" | "time" | "form" | "success";

function ReservarContent() {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  const [step, setStep] = useState<Step>("service");
  const [selectedService, setSelectedService] = useState<ServiceId | null>(
    (serviceParam as ServiceId) || null
  );
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [eventLink, setEventLink] = useState<string>("");
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    address: "",
    comments: "",
  });

  // Si hay un servicio en la URL, avanzar al paso de fecha
  useEffect(() => {
    if (serviceParam && services[serviceParam as ServiceId]) {
      setSelectedService(serviceParam as ServiceId);
      setStep("date");
    }
  }, [serviceParam]);

  // Cargar slots disponibles cuando se selecciona fecha y servicio
  useEffect(() => {
    if (selectedDate && selectedService && step === "time") {
      loadAvailableSlots();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate, selectedService, step]);

  const loadAvailableSlots = async () => {
    if (!selectedDate || !selectedService) return;

    setLoadingSlots(true);
    try {
      const response = await fetch(
        `/api/calendar/availability?date=${selectedDate}&service=${selectedService}`
      );
      const data = await response.json();
      setAvailableSlots(data.availableSlots || []);
    } catch (error) {
      console.error("Error al cargar slots:", error);
      setAvailableSlots([]);
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleServiceSelect = (serviceId: ServiceId) => {
    setSelectedService(serviceId);
    setStep("date");
  };

  const handleDateSelect = (date: string) => {
    setSelectedDate(date);
    setStep("time");
  };

  const handleTimeSelect = (time: string) => {
    setSelectedTime(time);
    setStep("form");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedService || !selectedDate || !selectedTime) return;

    setLoading(true);
    try {
      const response = await fetch("/api/calendar/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          serviceId: selectedService,
          date: selectedDate,
          time: selectedTime,
          ...formData,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setEventLink(data.eventLink || "");
        setStep("success");
      } else {
        alert(data.error || "Error al crear la reserva");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Error al crear la reserva. Por favor, intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const service = selectedService ? getServiceById(selectedService) : null;

  // Obtener fecha mínima (hoy) y máxima (configurado en siteConfig)
  const today = new Date();
  const maxDate = new Date();
  maxDate.setDate(today.getDate() + siteConfig.maxAdvanceDays);
  const minDateStr = formatDate(today); // Mínimo: hoy (no se pueden seleccionar fechas pasadas)
  const maxDateStr = formatDate(maxDate);

  if (step === "success") {
    return (
      <>
        <Header />
        <main className="min-h-screen py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="max-w-2xl mx-auto text-center">
              <CardHeader>
                <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-success/10 flex items-center justify-center">
                  <CheckCircle className="h-10 w-10 text-success" />
                </div>
                <CardTitle className="text-3xl">¡Reserva Confirmada!</CardTitle>
                <CardDescription className="text-lg mt-4">
                  Tu reserva ha sido creada exitosamente. Agrega el evento a tu calendario usando el enlace a continuación.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2 mb-6 text-left">
                  <p>
                    <strong>Servicio:</strong> {service?.name}
                  </p>
                  <p>
                    <strong>Fecha:</strong>{" "}
                    {new Date(selectedDate + "T12:00:00").toLocaleDateString("es-CL", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                  <p>
                    <strong>Hora:</strong> {selectedTime}
                  </p>
                  <p>
                    <strong>Cliente:</strong> {formData.customerName}
                  </p>
                </div>
                {eventLink && (
                  <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm font-semibold mb-2">
                      Agregar a tu calendario:
                    </p>
                    <Button
                      asChild
                      variant="primary"
                      size="lg"
                      className="w-full"
                    >
                      <a
                        href={eventLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Abrir en Google Calendar
                      </a>
                    </Button>
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      Haz clic para abrir el evento y agregarlo a tu calendario
                    </p>
                  </div>
                )}
                <div className="flex gap-4">
                  <Button asChild variant="outline" size="lg" className="flex-1">
                    <a href="/">Volver al Inicio</a>
                  </Button>
                  <Button asChild variant="primary" size="lg" className="flex-1">
                    <a href="/reservar">Nueva Reserva</a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
        <WhatsAppButton />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="min-h-screen py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-3xl sm:text-4xl font-bold font-display mb-4">
                Reserva tu Servicio
              </h1>
              <p className="text-gray-600">
                Completa los siguientes pasos para agendar tu cita
              </p>
            </div>

            {/* Progress Steps */}
            <div className="mb-8 flex items-center justify-between">
              {([
                { key: "service" as const, label: "Servicio" },
                { key: "date" as const, label: "Fecha" },
                { key: "time" as const, label: "Hora" },
                { key: "form" as const, label: "Datos" },
              ] as const).map((stepItem, idx) => {
                const isActive =
                  step === stepItem.key ||
                  (step === ("success" as Step) && idx < 4);
                const isCompleted =
                  (step === "date" && idx === 0) ||
                  (step === "time" && idx < 2) ||
                  (step === "form" && idx < 3) ||
                  (step === ("success" as Step));

                return (
                  <div key={stepItem.key} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                          isCompleted
                            ? "bg-primary text-white"
                            : isActive
                            ? "bg-primary/20 text-primary border-2 border-primary"
                            : "bg-gray-200 text-gray-500"
                        }`}
                      >
                        {isCompleted ? "✓" : idx + 1}
                      </div>
                      <span
                        className={`mt-2 text-sm ${
                          isActive || isCompleted
                            ? "text-primary font-semibold"
                            : "text-gray-500"
                        }`}
                      >
                        {stepItem.label}
                      </span>
                    </div>
                    {idx < 3 && (
                      <div
                        className={`h-1 flex-1 mx-2 ${
                          isCompleted ? "bg-primary" : "bg-gray-200"
                        }`}
                      />
                    )}
                  </div>
                );
              })}
            </div>

            {/* Step 1: Select Service */}
            {step === "service" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.values(services).map((service) => (
                  <Card
                    key={service.id}
                    className="cursor-pointer hover:shadow-lg transition-shadow"
                    onClick={() => handleServiceSelect(service.id as ServiceId)}
                  >
                    <CardHeader>
                      <div className="text-4xl mb-2">{service.icon}</div>
                      <CardTitle>{service.name}</CardTitle>
                      <CardDescription>{service.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-lg font-semibold text-primary mb-4">
                        {service.price}
                      </p>
                      <Button variant="primary" className="w-full">
                        Seleccionar
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {/* Step 2: Select Date */}
            {step === "date" && service && (
              <Card>
                <CardHeader>
                  <CardTitle>Selecciona la Fecha</CardTitle>
                  <CardDescription>
                    Servicio: {service.name} ({service.duration / 60} horas)
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Calendar
                    selectedDate={selectedDate}
                    onDateSelect={handleDateSelect}
                    minDate={minDateStr}
                    maxDate={maxDateStr}
                  />
                  {selectedDate && (
                    <p className="mt-4 text-sm text-gray-600 text-center">
                      Fecha seleccionada:{" "}
                      <strong>
                        {new Date(selectedDate + "T12:00:00").toLocaleDateString("es-CL", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </strong>
                    </p>
                  )}
                  <Button
                    variant="secondary"
                    onClick={() => setStep("service")}
                    className="mt-4"
                  >
                    Atrás
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Step 3: Select Time */}
            {step === "time" && service && selectedDate && (
              <Card>
                <CardHeader>
                  <CardTitle>Selecciona la Hora</CardTitle>
                  <CardDescription>
                    Horas disponibles para el {new Date(selectedDate + "T12:00:00").toLocaleDateString("es-CL", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {loadingSlots ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin text-primary" />
                      <span className="ml-2">Cargando horarios disponibles...</span>
                    </div>
                  ) : availableSlots.length === 0 ? (
                    <p className="text-center py-8 text-gray-500">
                      No hay horarios disponibles para esta fecha. Por favor,
                      selecciona otra fecha.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                      {availableSlots.map((time) => (
                        <Button
                          key={time}
                          variant={selectedTime === time ? "primary" : "outline"}
                          onClick={() => handleTimeSelect(time)}
                          className="h-12"
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  )}
                  <Button
                    variant="secondary"
                    onClick={() => setStep("date")}
                    className="mt-4"
                  >
                    Atrás
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Step 4: Form */}
            {step === "form" && service && (
              <Card>
                <CardHeader>
                  <CardTitle>Completa tus Datos</CardTitle>
                  <CardDescription>
                    Confirma los detalles de tu reserva
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="bg-gray-50 p-4 rounded-lg mb-6">
                      <p className="text-sm font-semibold mb-2">
                        Resumen de la Reserva:
                      </p>
                      <p className="text-sm">
                        <strong>Servicio:</strong> {service.name}
                      </p>
                      <p className="text-sm">
                        <strong>Fecha:</strong>{" "}
                        {new Date(selectedDate + "T12:00:00").toLocaleDateString("es-CL", {
                          weekday: "long",
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm">
                        <strong>Hora:</strong> {selectedTime}
                      </p>
                    </div>

                    <div>
                      <Label htmlFor="customerName">Nombre Completo *</Label>
                      <Input
                        id="customerName"
                        required
                        value={formData.customerName}
                        onChange={(e) =>
                          setFormData({ ...formData, customerName: e.target.value })
                        }
                        placeholder="Juan Pérez"
                      />
                    </div>

                    <div>
                      <Label htmlFor="customerEmail">Email *</Label>
                      <Input
                        id="customerEmail"
                        type="email"
                        required
                        value={formData.customerEmail}
                        onChange={(e) =>
                          setFormData({ ...formData, customerEmail: e.target.value })
                        }
                        placeholder="juan@ejemplo.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="customerPhone">Teléfono *</Label>
                      <Input
                        id="customerPhone"
                        type="tel"
                        required
                        value={formData.customerPhone}
                        onChange={(e) =>
                          setFormData({ ...formData, customerPhone: e.target.value })
                        }
                        placeholder="+56912345678"
                      />
                    </div>

                    <div>
                      <Label htmlFor="address">Dirección Completa *</Label>
                      <Input
                        id="address"
                        required
                        value={formData.address}
                        onChange={(e) =>
                          setFormData({ ...formData, address: e.target.value })
                        }
                        placeholder="Calle, número, comuna"
                      />
                    </div>

                    <div>
                      <Label htmlFor="comments">Comentarios Adicionales</Label>
                      <Textarea
                        id="comments"
                        value={formData.comments}
                        onChange={(e) =>
                          setFormData({ ...formData, comments: e.target.value })
                        }
                        placeholder="Información adicional que quieras compartir..."
                        rows={4}
                      />
                    </div>

                    <div className="flex gap-4">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => setStep("time")}
                      >
                        Atrás
                      </Button>
                      <Button type="submit" variant="primary" size="lg" disabled={loading}>
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Creando Reserva...
                          </>
                        ) : (
                          "Confirmar Reserva"
                        )}
                      </Button>
                    </div>
                  </form>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default function ReservarPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando...</p>
        </div>
      </div>
    }>
      <ReservarContent />
    </Suspense>
  );
}

