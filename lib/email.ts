import { Resend } from "resend";
import { generateICS } from "./ics-generator";
import { services } from "@/config/services";
import { siteConfig } from "@/config/site";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendReservationEmail(data: {
  serviceId: string;
  date: string;
  time: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  address: string;
  comments?: string;
  eventLink?: string;
}) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY no está configurado, no se enviará email");
    return;
  }

  const service = services[data.serviceId as keyof typeof services];
  if (!service) {
    throw new Error("Servicio no encontrado");
  }

  // Generar archivo .ics
  const icsContent = generateICS(data);

  // Formatear fecha para el email
  const eventDate = new Date(`${data.date}T${data.time}:00`);
  const formattedDate = eventDate.toLocaleDateString("es-CL", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const formattedTime = eventDate.toLocaleTimeString("es-CL", {
    hour: "2-digit",
    minute: "2-digit",
  });

  // HTML del email
  const emailHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #2563EB 0%, #06B6D4 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">${siteConfig.name}</h1>
        </div>
        
        <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #e5e7eb;">
          <h2 style="color: #2563EB; margin-top: 0;">¡Reserva Confirmada!</h2>
          
          <p>Hola <strong>${data.customerName}</strong>,</p>
          
          <p>Tu reserva ha sido confirmada exitosamente. Aquí están los detalles:</p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2563EB;">
            <p style="margin: 10px 0;"><strong>Servicio:</strong> ${service.name}</p>
            <p style="margin: 10px 0;"><strong>Fecha:</strong> ${formattedDate}</p>
            <p style="margin: 10px 0;"><strong>Hora:</strong> ${formattedTime}</p>
            <p style="margin: 10px 0;"><strong>Duración estimada:</strong> ${service.duration / 60} horas</p>
            <p style="margin: 10px 0;"><strong>Dirección:</strong> ${data.address}</p>
            <p style="margin: 10px 0;"><strong>Teléfono de contacto:</strong> ${data.customerPhone}</p>
            ${data.comments ? `<p style="margin: 10px 0;"><strong>Comentarios:</strong> ${data.comments}</p>` : ""}
          </div>
          
          ${data.eventLink ? `
          <div style="text-align: center; margin: 30px 0;">
            <a href="${data.eventLink}" 
               style="background: #2563EB; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: bold;">
              Agregar a Google Calendar
            </a>
          </div>
          ` : ""}
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 0 0 10px 0;"><strong>📎 Archivo adjunto:</strong></p>
            <p style="margin: 0; color: #6b7280; font-size: 14px;">
              Hemos adjuntado un archivo .ics que puedes descargar y agregar a tu calendario (Google Calendar, Outlook, Apple Calendar, etc.)
            </p>
          </div>
          
          <div style="background: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b;">
            <p style="margin: 0; color: #92400e;">
              <strong>⚠️ Importante:</strong> Si necesitas reagendar o cancelar tu cita, contáctanos por WhatsApp: 
              <a href="https://wa.me/${siteConfig.social.whatsapp.replace(/[^0-9]/g, "")}" style="color: #2563EB;">${siteConfig.social.whatsapp}</a>
            </p>
          </div>
          
          <p style="margin-top: 30px; color: #6b7280; font-size: 14px;">
            Gracias por confiar en nuestros servicios.<br>
            <strong>${siteConfig.name}</strong>
          </p>
        </div>
      </body>
    </html>
  `;

  try {
    const { data: emailData, error } = await resend.emails.send({
      from: `Lavados Santo Domingo <onboarding@resend.dev>`, // Cambiar cuando verifiques tu dominio
      to: data.customerEmail,
      subject: `Reserva Confirmada - ${service.name} - ${formattedDate}`,
      html: emailHTML,
      attachments: [
        {
          filename: `reserva-${data.date}-${data.time.replace(":", "")}.ics`,
          content: Buffer.from(icsContent).toString("base64"),
        },
      ],
    });

    if (error) {
      console.error("Error al enviar email:", error);
      throw error;
    }

    return emailData;
  } catch (error) {
    console.error("Error al enviar email:", error);
    throw error;
  }
}

