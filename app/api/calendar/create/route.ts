import { NextRequest, NextResponse } from "next/server";
import { createCalendarEvent } from "@/lib/google-calendar";
import { sendReservationEmail } from "@/lib/email";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const {
      serviceId,
      date,
      time,
      customerName,
      customerEmail,
      customerPhone,
      address,
      comments,
    } = body;

    // Validar campos requeridos
    if (
      !serviceId ||
      !date ||
      !time ||
      !customerName ||
      !customerEmail ||
      !customerPhone ||
      !address
    ) {
      return NextResponse.json(
        { error: "Todos los campos son requeridos" },
        { status: 400 }
      );
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(customerEmail)) {
      return NextResponse.json(
        { error: "Email inválido" },
        { status: 400 }
      );
    }

    // Crear evento en Google Calendar
    const event = await createCalendarEvent({
      serviceId,
      date,
      time,
      customerName,
      customerEmail,
      customerPhone,
      address,
      comments,
    });

    // Enviar email de confirmación (no bloquea si falla)
    try {
      await sendReservationEmail({
        serviceId,
        date,
        time,
        customerName,
        customerEmail,
        customerPhone,
        address,
        comments,
        eventLink: event.htmlLink || undefined,
      });
    } catch (emailError) {
      // Log del error pero no fallar la reserva
      console.error("Error al enviar email (reserva creada exitosamente):", emailError);
    }

    return NextResponse.json({
      success: true,
      eventId: event.id,
      eventLink: event.htmlLink, // Enlace para agregar a calendario
      message: "Reserva creada exitosamente",
    });
  } catch (error: any) {
    console.error("Error al crear reserva:", error);
    return NextResponse.json(
      { error: error.message || "Error al crear reserva" },
      { status: 500 }
    );
  }
}

