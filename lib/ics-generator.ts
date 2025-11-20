import { services } from "@/config/services";
import { siteConfig } from "@/config/site";

/**
 * Genera un archivo .ics (iCalendar) para agregar el evento a cualquier calendario
 */
export function generateICS(data: {
  serviceId: string;
  date: string;
  time: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  comments?: string;
}): string {
  const service = services[data.serviceId as keyof typeof services];
  if (!service) {
    throw new Error("Servicio no encontrado");
  }

  // Crear fecha/hora de inicio y fin
  const startDateTime = new Date(`${data.date}T${data.time}:00`);
  const endDateTime = new Date(startDateTime);
  endDateTime.setMinutes(endDateTime.getMinutes() + service.duration);

  // Formatear fechas en formato iCalendar (YYYYMMDDTHHmmssZ)
  const formatICSDate = (date: Date): string => {
    return date.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  };

  const startICS = formatICSDate(startDateTime);
  const endICS = formatICSDate(endDateTime);
  const nowICS = formatICSDate(new Date());

  // Generar UID único para el evento
  const uid = `${nowICS}-${data.customerEmail}@lavados-santo-domingo`;

  // Descripción del evento
  const description = `Servicio: ${service.name}\n` +
    `Cliente: ${data.customerName}\n` +
    `Dirección: ${data.address}\n` +
    `Teléfono: ${data.customerPhone}\n` +
    (data.comments ? `Comentarios: ${data.comments}\n` : "") +
    `\nPara reagendar o cancelar, contáctanos por WhatsApp: ${siteConfig.social.whatsapp}`;

  // Generar contenido .ics
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lavados Santo Domingo//Reservas//ES",
    "CALSCALE:GREGORIAN",
    "METHOD:REQUEST",
    "BEGIN:VEVENT",
    `UID:${uid}`,
    `DTSTAMP:${nowICS}`,
    `DTSTART:${startICS}`,
    `DTEND:${endICS}`,
    `SUMMARY:Lavado ${service.name} - ${data.customerName}`,
    `DESCRIPTION:${description.replace(/\n/g, "\\n")}`,
    `LOCATION:${data.address}`,
    `ORGANIZER;CN=${siteConfig.name}:MAILTO:${siteConfig.email}`,
    `ATTENDEE;CN=${data.customerName};RSVP=TRUE:MAILTO:${data.customerEmail}`,
    "STATUS:CONFIRMED",
    "SEQUENCE:0",
    "BEGIN:VALARM",
    "TRIGGER:-PT24H",
    "ACTION:EMAIL",
    `DESCRIPTION:Recordatorio: ${service.name} mañana`,
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  return icsContent;
}

