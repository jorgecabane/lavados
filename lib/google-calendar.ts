import { google } from "googleapis";
import { siteConfig } from "@/config/site";
import { services, BUFFER_TIME } from "@/config/services";
import { addMinutes, timeToMinutes, minutesToTime, formatDate } from "@/lib/utils";

// Inicializar cliente de Google Calendar
function getCalendarClient() {
  const auth = new google.auth.JWT(
    process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
    undefined,
    process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    ["https://www.googleapis.com/auth/calendar"]
  );

  return google.calendar({ version: "v3", auth });
}

// Consultar eventos de una fecha específica
export async function getEventsForDate(date: string) {
  try {
    const calendar = getCalendarClient();
    const calendarId = process.env.GOOGLE_CALENDAR_ID;

    if (!calendarId) {
      throw new Error("GOOGLE_CALENDAR_ID no está configurado");
    }

    // Crear fechas en zona horaria de Santiago para evitar problemas de UTC
    // Formato: YYYY-MM-DD -> crear fecha local en Santiago
    const [year, month, day] = date.split("-").map(Number);
    const startOfDay = new Date(year, month - 1, day, 0, 0, 0, 0);
    const endOfDay = new Date(year, month - 1, day, 23, 59, 59, 999);

    // Convertir a ISO string (esto mantendrá la hora local)
    const timeMin = startOfDay.toISOString();
    const timeMax = endOfDay.toISOString();

    console.log(`[DEBUG] Consultando eventos para ${date}:`, { timeMin, timeMax });

    const response = await calendar.events.list({
      calendarId,
      timeMin,
      timeMax,
      singleEvents: true,
      orderBy: "startTime",
    });

    const events = response.data.items || [];
    console.log(`[DEBUG] Eventos encontrados: ${events.length}`);
    events.forEach((event) => {
      console.log(`[DEBUG] Evento: ${event.summary} - ${event.start?.dateTime || event.start?.date} a ${event.end?.dateTime || event.end?.date}`);
    });

    return events;
  } catch (error) {
    console.error("Error al consultar eventos:", error);
    throw error;
  }
}

// Calcular horas disponibles para un servicio en una fecha
export async function getAvailableSlots(
  date: string,
  serviceId: string
): Promise<string[]> {
  const service = services[serviceId as keyof typeof services];
  if (!service) {
    throw new Error("Servicio no encontrado");
  }

  const events = await getEventsForDate(date);
  const businessStart = timeToMinutes(siteConfig.businessHours.start);
  const businessEnd = timeToMinutes(siteConfig.businessHours.end);
  const serviceDuration = service.duration;

  // Si la fecha es hoy, calcular la hora mínima permitida (hora actual + buffer)
  // Usar fecha local para comparar correctamente
  const today = new Date();
  const todayYear = today.getFullYear();
  const todayMonth = today.getMonth() + 1;
  const todayDay = today.getDate();
  const todayStr = `${todayYear}-${String(todayMonth).padStart(2, '0')}-${String(todayDay).padStart(2, '0')}`;
  const isToday = date === todayStr;
  let minAllowedTime = businessStart;

  if (isToday) {
    const now = new Date();
    const currentMinutes = now.getHours() * 60 + now.getMinutes();
    // Mínimo: hora actual + buffer de 30 minutos (para dar tiempo de preparación)
    minAllowedTime = Math.max(businessStart, currentMinutes + BUFFER_TIME);
    // Redondear hacia arriba al siguiente intervalo de 30 minutos
    minAllowedTime = Math.ceil(minAllowedTime / 30) * 30;
    console.log(`[DEBUG] Es hoy. Hora actual: ${currentMinutes}min, MinAllowed calculado: ${minAllowedTime}min`);
  } else {
    console.log(`[DEBUG] No es hoy (hoy: ${todayStr}, consultando: ${date}). Usando horario completo.`);
  }

  // Convertir eventos a rangos de tiempo en minutos
  const busySlots: Array<{ start: number; end: number }> = [];

  events.forEach((event) => {
    if (event.start?.dateTime && event.end?.dateTime) {
      const start = new Date(event.start.dateTime);
      const end = new Date(event.end.dateTime);

      // Extraer la fecha del evento en formato YYYY-MM-DD desde el string original
      // para evitar problemas de timezone
      const eventDateFromString = event.start.dateTime.split("T")[0];
      
      if (eventDateFromString === date) {
        // Parsear la hora directamente del string para evitar problemas de timezone
        // Formato esperado: "2025-11-20T14:30:00-03:00"
        const startTimeMatch = event.start.dateTime.match(/T(\d{2}):(\d{2})/);
        const endTimeMatch = event.end.dateTime.match(/T(\d{2}):(\d{2})/);
        
        if (startTimeMatch && endTimeMatch) {
          const startHours = parseInt(startTimeMatch[1], 10);
          const startMins = parseInt(startTimeMatch[2], 10);
          const endHours = parseInt(endTimeMatch[1], 10);
          const endMins = parseInt(endTimeMatch[2], 10);
          
          const startMinutes = startHours * 60 + startMins;
          const endMinutes = endHours * 60 + endMins;
          
          console.log(`[DEBUG] Evento ocupado: ${startMinutes}min (${startHours}:${String(startMins).padStart(2, '0')}) a ${endMinutes}min (${endHours}:${String(endMins).padStart(2, '0')})`);
          busySlots.push({ start: startMinutes, end: endMinutes });
        } else {
          // Fallback: usar Date si no se puede parsear
          const startMinutes = start.getHours() * 60 + start.getMinutes();
          const endMinutes = end.getHours() * 60 + end.getMinutes();
          console.log(`[DEBUG] Evento ocupado (fallback): ${startMinutes}min a ${endMinutes}min`);
          busySlots.push({ start: startMinutes, end: endMinutes });
        }
      }
    }
  });

  // Ordenar slots ocupados
  busySlots.sort((a, b) => a.start - b.start);

  // Calcular slots disponibles
  const availableSlots: string[] = [];
  let currentTime = minAllowedTime; // Usar minAllowedTime en lugar de businessStart

  console.log(`[DEBUG] Calculando slots. Horario: ${businessStart}min a ${businessEnd}min, Duración: ${serviceDuration}min, MinAllowed: ${minAllowedTime}min`);
  console.log(`[DEBUG] Eventos ocupados:`, busySlots);

  // Generar posibles horas de inicio cada 30 minutos
  while (currentTime + serviceDuration <= businessEnd) {
    const slotStart = currentTime;
    const slotEnd = slotStart + serviceDuration;

    // Verificar si el slot se solapa con algún evento existente
    const overlaps = busySlots.some((busy) => {
      // El slot no debe solaparse con eventos existentes
      return (
        (slotStart >= busy.start && slotStart < busy.end) ||
        (slotEnd > busy.start && slotEnd <= busy.end) ||
        (slotStart <= busy.start && slotEnd >= busy.end)
      );
    });

    // Verificar buffer ANTES del slot: si hay un evento que termina antes, 
    // el slot debe empezar al menos BUFFER_TIME minutos después
    const hasBufferIssueBefore = busySlots.some((busy) => {
      const timeAfterBusy = busy.end + BUFFER_TIME;
      return slotStart >= busy.end && slotStart < timeAfterBusy;
    });

    // Verificar buffer DESPUÉS del slot: si el slot termina muy cerca del inicio de un evento,
    // no debe estar disponible (necesitamos buffer para transporte)
    const hasBufferIssueAfter = busySlots.some((busy) => {
      // El slot debe terminar al menos BUFFER_TIME minutos antes del inicio del evento
      const timeBeforeBusy = busy.start - BUFFER_TIME;
      return slotEnd > timeBeforeBusy && slotEnd <= busy.start;
    });

    if (!overlaps && !hasBufferIssueBefore && !hasBufferIssueAfter) {
      availableSlots.push(minutesToTime(slotStart));
    }

    // Avanzar 30 minutos para el siguiente slot
    currentTime += 30;
  }

  console.log(`[DEBUG] Slots disponibles encontrados: ${availableSlots.length}`, availableSlots);
  return availableSlots;
}

// Crear evento en Google Calendar
export async function createCalendarEvent(data: {
  serviceId: string;
  date: string;
  time: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  comments?: string;
}) {
  try {
    const calendar = getCalendarClient();
    const calendarId = process.env.GOOGLE_CALENDAR_ID;
    const companyEmail = process.env.COMPANY_EMAIL || siteConfig.email;

    if (!calendarId) {
      throw new Error("GOOGLE_CALENDAR_ID no está configurado");
    }

    const service = services[data.serviceId as keyof typeof services];
    if (!service) {
      throw new Error("Servicio no encontrado");
    }

    // Crear fecha/hora de inicio
    const startDateTime = new Date(`${data.date}T${data.time}:00`);
    const endDateTime = new Date(startDateTime);
    endDateTime.setMinutes(endDateTime.getMinutes() + service.duration);

    // Descripción del evento
    const description = `Muchas gracias por confiar en nuestros servicios.

Si necesitas reagendar o cancelar tu cita, contáctanos por WhatsApp: ${siteConfig.social.whatsapp}

Detalles del servicio:
- Cliente: ${data.customerName}
- Servicio: ${service.name}
- Duración estimada: ${service.duration / 60} horas
- Dirección: ${data.address}
- Teléfono: ${data.customerPhone}
${data.comments ? `- Comentarios: ${data.comments}` : ""}`;

    // Agregar información de contacto en la descripción
    const descriptionWithContacts = `${description}

Contactos:
- Cliente: ${data.customerEmail}
- Empresa: ${companyEmail}`;

    const event = {
      summary: `Lavado ${service.name} - ${data.customerName}`,
      description: descriptionWithContacts,
      start: {
        dateTime: startDateTime.toISOString(),
        timeZone: "America/Santiago",
      },
      end: {
        dateTime: endDateTime.toISOString(),
        timeZone: "America/Santiago",
      },
      // Nota: Service Accounts no pueden invitar attendees sin Domain-Wide Delegation
      // El evento se crea en el calendario compartido y los usuarios pueden verlo ahí
      reminders: {
        useDefault: false,
        overrides: [
          { method: "email", minutes: 24 * 60 }, // 1 día antes
          { method: "popup", minutes: 60 }, // 1 hora antes
        ],
      },
    };

    const response = await calendar.events.insert({
      calendarId,
      requestBody: event,
      // No usar sendUpdates ya que no podemos invitar attendees con Service Account
    });

    return response.data;
  } catch (error) {
    console.error("Error al crear evento:", error);
    throw error;
  }
}

