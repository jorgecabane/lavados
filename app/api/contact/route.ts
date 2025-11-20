import { NextRequest, NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/contact-email";

export const dynamic = "force-dynamic";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { name, email, phone, message } = body;

    // Validar campos requeridos
    if (!name || !email || !phone || !message) {
      return NextResponse.json(
        { error: "Todos los campos son requeridos" },
        { status: 400 }
      );
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Email inválido" },
        { status: 400 }
      );
    }

    // Enviar emails
    await sendContactEmail({
      name,
      email,
      phone,
      message,
    });

    return NextResponse.json({
      success: true,
      message: "Mensaje enviado exitosamente",
    });
  } catch (error: any) {
    console.error("Error al enviar mensaje de contacto:", error);
    return NextResponse.json(
      { error: error.message || "Error al enviar el mensaje" },
      { status: 500 }
    );
  }
}

