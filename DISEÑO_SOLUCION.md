# Diseño de Solución - Lavados a Domicilio Santo Domingo

## 🎨 Paleta de Colores

### Colores Primarios
- **Azul Profesional**: `#2563EB` (blue-600) - Confianza, profesionalismo, limpieza
- **Azul Oscuro**: `#1E40AF` (blue-800) - Énfasis y contraste

### Colores Secundarios
- **Verde Agua**: `#06B6D4` (cyan-500) - Frescura, agua, limpieza
- **Verde Suave**: `#10B981` (emerald-500) - Naturaleza, eco-friendly

### Colores Terciarios
- **Amarillo/Oro**: `#F59E0B` (amber-500) - Calidad premium, destacar
- **Gris Claro**: `#F3F4F6` (gray-100) - Fondos suaves
- **Gris Medio**: `#6B7280` (gray-500) - Textos secundarios

### Colores de Estado
- **Éxito**: `#10B981` (emerald-500)
- **Advertencia**: `#F59E0B` (amber-500)
- **Error**: `#EF4444` (red-500)
- **Info**: `#3B82F6` (blue-500)

## 📝 Tipografías

### Tipografía Primaria
- **Font Family**: `Inter` o `Poppins` (Google Fonts)
- **Uso**: Títulos principales, CTAs, navegación
- **Pesos**: 600 (semibold), 700 (bold)

### Tipografía Secundaria
- **Font Family**: `Roboto` o `Open Sans` (Google Fonts)
- **Uso**: Textos de cuerpo, descripciones, contenido
- **Pesos**: 400 (regular), 500 (medium)

## 🏗️ Arquitectura del Proyecto

### Stack Tecnológico Propuesto
- **Framework**: Next.js 14 (App Router) - SEO optimizado, SSR/SSG
- **Estilos**: Tailwind CSS
- **Formularios**: React Hook Form + Zod (validación)
- **Calendario**: Google Calendar API (maneja eventos y envío automático de emails)
- **SEO**: next-seo, sitemap, robots.txt

### ⚡ Arquitectura Simplificada
- **Sin Base de Datos**: No almacenamos usuarios, solo creamos eventos en Google Calendar
- **Sin Servicio de Email**: Google Calendar API envía automáticamente invitaciones por email
- **Sin Autenticación**: No requiere login de usuarios
- **Solo Google Calendar API**: Crea eventos, invita participantes (cliente y empresa), bloquea horas

### Estructura de Carpetas
```
lavados/
├── app/
│   ├── (pages)/
│   │   ├── page.tsx              # Home
│   │   ├── servicios/
│   │   ├── reservar/
│   │   ├── nosotros/
│   │   └── contacto/
│   ├── api/
│   │   └── calendar/
│   │       ├── route.ts          # Endpoint para crear eventos
│   │       └── availability.ts   # Endpoint para consultar horas disponibles
│   └── layout.tsx
├── components/
│   ├── ui/                       # Componentes reutilizables
│   ├── sections/                 # Secciones de página
│   └── forms/                    # Formularios (reserva)
├── config/
│   ├── site.ts                   # Configuración del sitio
│   ├── services.ts               # Servicios ofrecidos
│   └── colors.ts                 # Paleta de colores
├── lib/
│   ├── google-calendar.ts        # Integración Google Calendar API
│   └── utils.ts
└── public/
    └── images/
```

## 📄 Secciones de la Página Web

### 1. **Header/Navbar**
- Logo de la empresa
- Menú de navegación: Inicio, Servicios, Nosotros, Contacto
- Botón CTA: "Reservar Ahora" (destacado)
- Responsive con menú hamburguesa

### 2. **Hero Section**
- Título principal: "Lavado Profesional a Domicilio en Santo Domingo"
- Subtítulo con beneficios clave
- Imagen hero (lavado de auto profesional)
- CTA principal: "Reservar Servicio"
- CTA secundario: "Ver Servicios"
- Badge de confianza: "Más de X clientes satisfechos"

### 3. **Servicios Destacados**
- Grid de 4 servicios principales:
  - 🚗 Lavado de Autos Full
  - 🏠 Lavado de Fachadas
  - 🪟 Lavado de Canaletas y Ventanales
  - ✨ Car Detailing Premium
- Cada servicio con:
  - Icono/Imagen
  - Título
  - Descripción breve
  - Precio desde (opcional)
  - Botón "Ver Detalles" / "Reservar"

### 4. **Por Qué Elegirnos**
- 3-4 puntos clave:
  - ✅ Profesionales certificados
  - ✅ Equipos de última generación
  - ✅ Productos ecológicos
  - ✅ Garantía de satisfacción
- Iconos visuales

### 5. **Proceso de Trabajo** (Opcional)
- Pasos numerados:
  1. Reserva online
  2. Confirmación inmediata
  3. Llegada a domicilio
  4. Servicio profesional
  5. Pago y satisfacción

### 6. **Galería/Testimonios**
- Grid de imágenes de trabajos realizados
- Testimonios de clientes con:
  - Foto del cliente (placeholder)
  - Nombre
  - Servicio contratado
  - Rating (estrellas)
  - Comentario

### 7. **Reviews/Calificaciones**
- Sección destacada con promedio de estrellas
- Integración con Google Reviews (opcional)
- Badges de confianza

### 8. **CTA Intermedio**
- "¿Listo para tener tu auto/casa impecable?"
- Botón: "Reserva tu Cita Ahora"

### 9. **Nosotros (Quiénes Somos)**
- Historia de la empresa
- Misión y visión
- Valores
- Equipo (opcional con fotos placeholder)

### 10. **Zona de Cobertura**
- Mapa o lista de zonas atendidas en Santo Domingo
- Badge: "Servicio en toda Santo Domingo"

### 11. **Contacto**
- Información de contacto:
  - 📞 Teléfono/WhatsApp: +569999999999
  - 📧 Email
  - 📍 Dirección (si aplica)
  - 🕐 Horarios de atención
- Formulario de contacto rápido
- Botones de redes sociales

### 12. **Footer**
- Logo
- Links rápidos (servicios, nosotros, contacto)
- Redes sociales:
  - Facebook
  - Instagram
  - WhatsApp (destacado)
- Información legal (Términos, Privacidad)
- Copyright

## 🎯 CTAs (Call to Actions) Estratégicos

1. **CTA Principal**: "Reservar Ahora" / "Agenda tu Servicio"
   - Color: Azul primario (#2563EB)
   - Ubicaciones: Header, Hero, después de servicios

2. **CTA Secundario**: "Ver Servicios" / "Más Información"
   - Color: Verde agua (#06B6D4)
   - Ubicaciones: Hero, secciones informativas

3. **CTA de Contacto**: "Contáctanos por WhatsApp"
   - Color: Verde WhatsApp (#25D366)
   - Flotante (botón fijo en esquina)

4. **CTA de Urgencia**: "Llámanos Ahora"
   - Color: Amarillo/Oro (#F59E0B)
   - En sección de contacto

## 🔍 Estrategia SEO

### Keywords Principales
- "lavado de auto santo domingo"
- "car detailing santo domingo"
- "lavado de autos a domicilio santo domingo"
- "lavado de fachada santo domingo"
- "lavado de canaletas santo domingo"
- "limpieza de ventanales santo domingo"

### Optimizaciones
- Meta tags optimizados por página
- Schema.org markup (LocalBusiness, Service)
- Open Graph para redes sociales
- Sitemap.xml
- Robots.txt
- URLs amigables (/servicios/lavado-autos)
- Contenido rico con keywords naturales
- Imágenes con alt text descriptivo
- Velocidad de carga optimizada
- Mobile-first responsive

## 📱 Funcionalidades de Reserva

### ⏱️ Configuración de Duraciones y Buffer

#### Duraciones por Servicio (Parametrizable)
```typescript
// config/services.ts
export const serviceDurations = {
  'lavado-autos': 120,        // 2 horas en minutos
  'lavado-fachada': 120,       // 2 horas
  'canaletas-ventanales': 120, // 2 horas
  'car-detailing': 300,        // 5 horas
}

export const BUFFER_TIME = 30; // 30 minutos entre servicios
```

#### Lógica de Disponibilidad
1. **Consultar eventos existentes** en Google Calendar para la fecha seleccionada
2. **Calcular slots disponibles** considerando:
   - Horario de trabajo: 8:00 - 19:00 (último trabajo debe terminar antes o justo a las 19:00)
   - Eventos ya agendados
   - Duración del servicio seleccionado
   - Buffer de 30 minutos después de cada servicio
3. **Ejemplo de cálculo**:
   - Si hay un evento de 14:00-16:00 (lavado de auto de 2h)
   - El siguiente slot disponible sería: 16:30 (16:00 + 30min buffer)
   - Si el nuevo servicio es de 2h, ocuparía: 16:30-18:30 ✅ (disponible, termina antes de 19:00)
   - Si el servicio fuera de 3h empezando a las 16:30, ocuparía: 16:30-19:30 ❌ (NO disponible, excede 19:00)

### Flujo de Reserva Detallado

1. **Usuario selecciona servicio**
   - El sistema carga la duración del servicio seleccionado

2. **Usuario selecciona fecha**
   - Sistema consulta Google Calendar API para esa fecha
   - Obtiene todos los eventos del día

3. **Sistema calcula horas disponibles**:
   ```
   - Horario de trabajo: 8:00 - 19:00 (último trabajo termina a las 19:00)
   - Eventos existentes: [14:00-16:00]
   - Duración servicio: 2 horas
   - Buffer: 30 minutos
   
   Cálculo:
   - Slot 1: 8:00-10:00 (libre)
   - Slot 2: 10:00-12:00 (libre)
   - Slot 3: 12:00-14:00 (libre)
   - Slot 4: 14:00-16:00 (OCUPADO)
   - Slot 5: 16:30-18:30 (disponible - termina antes de 19:00)
   - Slot 6: 17:00-19:00 (disponible - termina justo a las 19:00)
   - Resultado: Slots disponibles [8:00, 10:00, 12:00, 16:30, 17:00]
   ```

4. **Usuario ve y selecciona hora disponible**
   - Solo se muestran horas que permiten completar el servicio + buffer dentro del horario

5. **Usuario completa formulario**:
   - Nombre completo
   - Email (para invitación del calendario)
   - Teléfono
   - Dirección completa
   - Comentarios adicionales

6. **Confirma reserva**

7. **Sistema crea evento en Google Calendar**:
   - **Inicio**: Hora seleccionada
   - **Fin**: Hora seleccionada + duración del servicio
   - **Título**: "Lavado [Servicio] - [Nombre Cliente]"
   - **Invitados**: Cliente (email) y Empresa (email)
   - **Descripción**: Ver abajo
   - **Google envía automáticamente invitaciones por email**

### Datos del Evento en Google Calendar
- **Título**: "Lavado [Servicio] - [Nombre Cliente]"
- **Duración**: Según configuración del servicio (2h, 5h, etc.)
- **Descripción estándar**:
  ```
  Muchas gracias por confiar en nuestros servicios.
  
  Si necesitas reagendar o cancelar tu cita, contáctanos por WhatsApp: +569999999999
  
  Detalles del servicio:
  - Cliente: [Nombre]
  - Servicio: [Tipo]
  - Duración estimada: [X horas]
  - Dirección: [Dirección]
  - Teléfono: [Teléfono]
  - Comentarios: [Comentarios]
  ```

### 🔍 Consulta de Disponibilidad con Google Calendar API

#### Endpoint: `/api/calendar/availability`
```typescript
// Consulta eventos de una fecha específica
GET /api/calendar/availability?date=2024-01-15&service=lavado-autos

// Respuesta:
{
  "date": "2024-01-15",
  "service": "lavado-autos",
  "duration": 120, // minutos
  "buffer": 30,    // minutos
  "businessHours": {
    "start": "08:00",
    "end": "19:00"
  },
  "existingEvents": [
    { "start": "14:00", "end": "16:00" }
  ],
  "availableSlots": [
    "08:00",
    "10:00",
    "12:00"
  ]
}
```

#### Lógica de Cálculo (Pseudocódigo)
```
1. Obtener eventos del día desde Google Calendar
2. Definir horario de trabajo: 8:00-19:00 (último trabajo termina a las 19:00)
3. Para cada posible hora de inicio:
   - Calcular hora de fin = hora inicio + duración servicio
   - Verificar que no se solape con eventos existentes
   - Verificar que no exceda horario de trabajo
   - Verificar que después del evento anterior haya buffer suficiente
4. Retornar solo horas válidas
```

## 🎨 Elementos de Diseño

### Estilo Visual
- **Estilo**: Moderno, limpio, minimalista
- **Espaciado**: Generoso (breathing room)
- **Bordes**: Redondeados suaves (rounded-lg, rounded-xl)
- **Sombras**: Sutiles para profundidad
- **Gradientes**: Opcionales en CTAs para modernidad
- **Iconos**: Lucide React o Heroicons
- **Imágenes**: Placeholder de Unsplash/Pexels con keywords relevantes

### Componentes Reutilizables
- Button (variantes: primary, secondary, outline)
- Card (para servicios, testimonios)
- Input/FormField
- Modal (para confirmaciones)
- Calendar (integración con Google)
- TestimonialCard
- ServiceCard

## 📊 Configuración Parametrizable

### Archivos de Configuración Central

#### `config/site.ts` - Configuración General
```typescript
export const siteConfig = {
  name: "Lavados a Domicilio Santo Domingo",
  phone: "+569999999999",
  email: "contacto@lavados.cl", // Email de la empresa
  address: "Santo Domingo, Chile",
  social: {
    whatsapp: "+569999999999",
    facebook: "...",
    instagram: "..."
  },
  businessHours: {
    start: "08:00",  // Horario de inicio de trabajo
    end: "19:00",    // Horario de fin de trabajo (último trabajo termina a las 19:00)
    days: ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado"]
  }
}
```

#### `config/services.ts` - Servicios y Duraciones
```typescript
export const services = {
  'lavado-autos': {
    name: 'Lavado de Autos Full',
    duration: 120, // minutos (2 horas)
    price: 'Desde $XX.XXX',
    description: '...'
  },
  'lavado-fachada': {
    name: 'Lavado de Fachadas',
    duration: 120, // minutos (2 horas)
    price: 'Desde $XX.XXX',
    description: '...'
  },
  'canaletas-ventanales': {
    name: 'Lavado de Canaletas y Ventanales',
    duration: 120, // minutos (2 horas)
    price: 'Desde $XX.XXX',
    description: '...'
  },
  'car-detailing': {
    name: 'Car Detailing Premium',
    duration: 300, // minutos (5 horas)
    price: 'Desde $XX.XXX',
    description: '...'
  }
}

export const BUFFER_TIME = 30; // minutos entre servicios
```

## ✅ Próximos Pasos

1. Aprobar este diseño
2. Crear estructura del proyecto Next.js
3. Configurar Tailwind con colores personalizados
4. Implementar componentes base
5. Crear páginas y secciones
6. Integrar Google Calendar API:
   - Configurar credenciales de servicio (Service Account)
   - Endpoint para consultar horas disponibles (con lógica de duraciones y buffer)
   - Endpoint para crear eventos con duración correcta e invitados
   - Implementar cálculo de slots disponibles considerando eventos existentes
7. Optimizar SEO
8. Testing y ajustes finales

## 🔑 Configuración Google Calendar API

### Requisitos
- Cuenta de Google Workspace o Gmail
- Crear proyecto en Google Cloud Console
- Habilitar Google Calendar API
- Crear Service Account y descargar credenciales JSON
- Compartir calendario con el email del Service Account
- Configurar variables de entorno:
  - `GOOGLE_CALENDAR_ID`: ID del calendario principal
  - `GOOGLE_SERVICE_ACCOUNT_EMAIL`: Email del service account
  - `GOOGLE_PRIVATE_KEY`: Clave privada del service account
  - `COMPANY_EMAIL`: Email de la empresa (recibirá invitaciones)

