export const siteConfig = {
  name: "Lavados a Domicilio Santo Domingo",
  phone: "+569999999999",
  email: "contacto@lavados.cl",
  address: "Santo Domingo, Chile",
  social: {
    whatsapp: "+569999999999",
    facebook: "https://facebook.com/lavados-santo-domingo",
    instagram: "https://instagram.com/lavados_santo_domingo",
  },
  businessHours: {
    start: "08:00",
    end: "19:00", // Último trabajo termina a las 19:00
    days: ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
  },
  maxAdvanceDays: 30, // Máximo de días de anticipación para reservar (1 mes)
  whatsappMessage: "Hola, me interesa conocer más sobre sus servicios de lavado.",
} as const;

