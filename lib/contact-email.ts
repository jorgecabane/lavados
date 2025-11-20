import { Resend } from "resend";
import { siteConfig } from "@/config/site";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail(data: {
  name: string;
  email: string;
  phone: string;
  message: string;
}) {
  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY no está configurado, no se enviará email");
    throw new Error("Servicio de email no configurado");
  }

  // Email para la empresa
  const companyEmailHTML = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #2563EB 0%, #06B6D4 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 28px;">Nuevo Mensaje de Contacto</h1>
        </div>
        
        <div style="background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; border: 1px solid #e5e7eb;">
          <p>Has recibido un nuevo mensaje desde el formulario de contacto:</p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2563EB;">
            <p style="margin: 10px 0;"><strong>Nombre:</strong> ${data.name}</p>
            <p style="margin: 10px 0;"><strong>Email:</strong> <a href="mailto:${data.email}">${data.email}</a></p>
            <p style="margin: 10px 0;"><strong>Teléfono:</strong> <a href="tel:${data.phone}">${data.phone}</a></p>
            <div style="margin-top: 15px; padding-top: 15px; border-top: 1px solid #e5e7eb;">
              <p style="margin: 0 0 10px 0;"><strong>Mensaje:</strong></p>
              <p style="margin: 0; white-space: pre-wrap;">${data.message}</p>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="mailto:${data.email}" 
               style="background: #2563EB; color: white; padding: 12px 24px; text-decoration: none; border-radius: 8px; display: inline-block;">
              Responder por Email
            </a>
          </div>
        </div>
      </body>
    </html>
  `;

  // Email de confirmación para el cliente
  const customerEmailHTML = `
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
          <h2 style="color: #2563EB; margin-top: 0;">¡Gracias por contactarnos!</h2>
          
          <p>Hola <strong>${data.name}</strong>,</p>
          
          <p>Hemos recibido tu mensaje y nos pondremos en contacto contigo a la brevedad posible.</p>
          
          <div style="background: white; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #2563EB;">
            <p style="margin: 0 0 10px 0;"><strong>Resumen de tu mensaje:</strong></p>
            <p style="margin: 5px 0;">${data.message.substring(0, 200)}${data.message.length > 200 ? '...' : ''}</p>
          </div>
          
          <div style="background: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b;">
            <p style="margin: 0; color: #92400e;">
              <strong>💡 Tip:</strong> Si necesitas una respuesta más rápida, también puedes contactarnos por WhatsApp: 
              <a href="https://wa.me/${siteConfig.social.whatsapp.replace(/[^0-9]/g, "")}" style="color: #2563EB;">${siteConfig.social.whatsapp}</a>
            </p>
          </div>
          
          <p style="margin-top: 30px; color: #6b7280; font-size: 14px;">
            Saludos cordiales,<br>
            <strong>${siteConfig.name}</strong>
          </p>
        </div>
      </body>
    </html>
  `;

  try {
    // Enviar email a la empresa
    const companyEmail = await resend.emails.send({
      from: `Lavados Santo Domingo <onboarding@resend.dev>`, // Cambiar cuando verifiques tu dominio
      to: siteConfig.email,
      replyTo: data.email, // Permite responder directamente al cliente
      subject: `Nuevo mensaje de contacto de ${data.name}`,
      html: companyEmailHTML,
    });

    // Enviar email de confirmación al cliente
    const customerEmail = await resend.emails.send({
      from: `Lavados Santo Domingo <onboarding@resend.dev>`, // Cambiar cuando verifiques tu dominio
      to: data.email,
      subject: `Gracias por contactarnos - ${siteConfig.name}`,
      html: customerEmailHTML,
    });

    return {
      companyEmailId: companyEmail.data?.id,
      customerEmailId: customerEmail.data?.id,
    };
  } catch (error) {
    console.error("Error al enviar email de contacto:", error);
    throw error;
  }
}

