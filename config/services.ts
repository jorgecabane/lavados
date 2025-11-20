export const BUFFER_TIME = 30; // minutos entre servicios

export const services = {
  "lavado-autos": {
    id: "lavado-autos",
    name: "Lavado de Autos Full",
    duration: 120, // minutos (2 horas)
    price: "Desde $25.000",
    description:
      "Lavado completo de exterior e interior de tu vehículo. Incluye aspirado, limpieza de tapicería, lavado de motor y encerado.",
    icon: "🚗",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
  },
  "lavado-fachada": {
    id: "lavado-fachada",
    name: "Lavado de Fachadas",
    duration: 120, // minutos (2 horas)
    price: "Desde $30.000",
    description:
      "Limpieza profesional de fachadas de casas y edificios. Eliminamos suciedad, moho y manchas, dejando tu propiedad como nueva.",
    icon: "🏠",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800",
  },
  "canaletas-ventanales": {
    id: "canaletas-ventanales",
    name: "Lavado de Canaletas y Ventanales",
    duration: 120, // minutos (2 horas)
    price: "Desde $20.000",
    description:
      "Limpieza profunda de canaletas y ventanales. Removemos hojas, suciedad y residuos, mejorando el drenaje y la apariencia.",
    icon: "🪟",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
  },
  "car-detailing": {
    id: "car-detailing",
    name: "Car Detailing Premium",
    duration: 300, // minutos (5 horas)
    price: "Desde $80.000",
    description:
      "Servicio premium de detailing completo. Pulido, encerado profesional, tratamiento de cuero, limpieza de motor y más.",
    icon: "✨",
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800",
  },
} as const;

export type ServiceId = keyof typeof services;

export const getServiceById = (id: string): typeof services[ServiceId] | undefined => {
  return services[id as ServiceId];
};

