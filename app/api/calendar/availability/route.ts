import { NextRequest, NextResponse } from "next/server";
import { getAvailableSlots, getEventsForDate } from "@/lib/google-calendar";
import { services } from "@/config/services";
import { siteConfig } from "@/config/site";
import { timeToMinutes } from "@/lib/utils";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const date = searchParams.get("date");
    const serviceId = searchParams.get("service");
    const debug = searchParams.get("debug") === "true";

    if (!date || !serviceId) {
      return NextResponse.json(
        { error: "Fecha y servicio son requeridos" },
        { status: 400 }
      );
    }

    const slots = await getAvailableSlots(date, serviceId);

    const response: any = {
      date,
      service: serviceId,
      availableSlots: slots,
    };

    // Modo debug: incluir información adicional
    if (debug) {
      const events = await getEventsForDate(date);
      const service = services[serviceId as keyof typeof services];
      const businessStart = timeToMinutes(siteConfig.businessHours.start);
      const businessEnd = timeToMinutes(siteConfig.businessHours.end);
      
      response.debug = {
        eventsFound: events.length,
        events: events.map((e) => ({
          id: e.id,
          summary: e.summary,
          start: e.start?.dateTime || e.start?.date,
          end: e.end?.dateTime || e.end?.date,
        })),
        businessHours: {
          start: `${Math.floor(businessStart/60)}:${String(businessStart%60).padStart(2, '0')}`,
          end: `${Math.floor(businessEnd/60)}:${String(businessEnd%60).padStart(2, '0')}`,
        },
        serviceDuration: service?.duration || 0,
      };
    }

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error al consultar disponibilidad:", error);
    return NextResponse.json(
      { error: "Error al consultar disponibilidad", details: error instanceof Error ? error.message : String(error) },
      { status: 500 }
    );
  }
}

