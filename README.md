# Lavados a Domicilio Santo Domingo

Sitio web profesional para servicios de lavado a domicilio en Santo Domingo, Chile. Incluye sistema de reservas integrado con Google Calendar.

## 🚀 Características

- ✅ Diseño moderno y responsive
- ✅ Sistema de reservas con Google Calendar
- ✅ Calendario inline para selección de fechas
- ✅ Cálculo automático de disponibilidad con buffer de tiempo
- ✅ Envío automático de emails con Resend (confirmaciones y contactos)
- ✅ Archivos .ics adjuntos para agregar eventos a cualquier calendario
- ✅ Enlaces directos a Google Calendar
- ✅ SEO optimizado para búsquedas locales
- ✅ Configuración parametrizable
- ✅ Sin base de datos (todo se maneja con Google Calendar)

## 🛠️ Tecnologías

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Google Calendar API** - Para gestión de eventos y disponibilidad
- **Resend** - Para envío de emails (confirmaciones y contactos)
- **Lucide React** - Iconos
- **date-fns** - Utilidades de fecha

## 📋 Requisitos Previos

1. Node.js 18+ instalado
2. Cuenta de Google con acceso a Google Calendar API
3. Calendario de Google creado para las reservas
4. Cuenta en Resend (gratis hasta 3,000 emails/mes)

## 🔧 Instalación

1. Clonar el repositorio o navegar al directorio:
```bash
cd lavados
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno:
Crea un archivo `.env.local` en la raíz del proyecto:

```env
# Google Calendar API
GOOGLE_CALENDAR_ID=tu-calendario-id@group.calendar.google.com
GOOGLE_SERVICE_ACCOUNT_EMAIL=tu-service-account@proyecto.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
COMPANY_EMAIL=contacto@lavados.cl

# Resend (para envío de emails)
RESEND_API_KEY=re_tu_api_key_aqui

# Site Configuration
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

**⚠️ Importante:** 
- El archivo `.env.local` NO debe subirse a Git (ya está en `.gitignore`)
- En producción, configura estas variables en el dashboard de tu plataforma de hosting

## 🔑 Configuración de Google Calendar API

### Paso 1: Crear Proyecto en Google Cloud Console

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Habilita la **Google Calendar API**

### Paso 2: Crear Service Account

1. Ve a **IAM & Admin** > **Service Accounts**
2. Crea una nueva Service Account
3. Descarga el archivo JSON de credenciales
4. Copia el **email** de la Service Account

### Paso 3: Configurar Calendario

1. Abre Google Calendar
2. Crea un nuevo calendario o usa uno existente
3. Ve a **Configuración del calendario** > **Compartir con personas específicas**
4. Agrega el email de la Service Account con permisos de **Hacer cambios en eventos**
5. Copia el **ID del calendario** (se encuentra en la configuración)

### Paso 4: Configurar Variables de Entorno

1. Extrae el `private_key` del archivo JSON descargado
2. Mantén los `\n` literales en el string (el código los procesa automáticamente)
3. Agrega las variables al archivo `.env.local`

## 📧 Configuración de Resend (Emails)

### Paso 1: Crear Cuenta en Resend

1. Ve a [resend.com](https://resend.com)
2. Crea una cuenta (gratis hasta 3,000 emails/mes)
3. Verifica tu email

### Paso 2: Obtener API Key

1. En el dashboard de Resend, ve a **API Keys**
2. Crea una nueva API Key
3. Copia la API Key (solo se muestra una vez)
4. Agrega `RESEND_API_KEY` a tu `.env.local`

### Paso 3: Verificar Dominio (Opcional para Producción)

Para producción, puedes verificar tu dominio en Resend para enviar desde tu propio dominio:
1. Ve a **Domains** en Resend
2. Agrega tu dominio
3. Configura los registros DNS que te indique
4. Actualiza el `from` en `lib/email.ts` y `lib/contact-email.ts`

## 🚀 Ejecutar en Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 📦 Build para Producción

```bash
npm run build
npm start
```

## 📁 Estructura del Proyecto

```
lavados/
├── app/                    # Páginas y rutas (App Router)
│   ├── api/               # API routes
│   │   └── calendar/      # Endpoints de Google Calendar
│   ├── reservar/          # Página de reservas
│   ├── servicios/         # Página de servicios
│   ├── nosotros/          # Página sobre nosotros
│   └── contacto/          # Página de contacto
├── components/            # Componentes React
│   ├── ui/               # Componentes UI base
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── input.tsx
│   │   ├── textarea.tsx
│   │   ├── label.tsx
│   │   └── calendar.tsx  # Calendario inline
│   ├── header.tsx        # Header/Navbar
│   ├── footer.tsx        # Footer
│   └── whatsapp-button.tsx # Botón flotante WhatsApp
├── config/               # Archivos de configuración
│   ├── site.ts          # Configuración del sitio
│   ├── services.ts      # Servicios y duraciones
│   └── colors.ts        # Paleta de colores
├── app/
│   ├── api/              # API Routes
│   │   ├── calendar/     # Endpoints de Google Calendar
│   │   │   ├── availability/route.ts
│   │   │   └── create/route.ts
│   │   └── contact/route.ts # Endpoint para formulario de contacto
│   └── (pages)/          # Páginas públicas
└── lib/                 # Utilidades
    ├── google-calendar.ts # Integración Google Calendar
    ├── email.ts          # Emails de reservas (Resend)
    ├── contact-email.ts  # Emails de contacto (Resend)
    ├── ics-generator.ts  # Generador de archivos .ics
    └── utils.ts         # Funciones auxiliares
```

## ⚙️ Configuración Parametrizable

### Servicios (`config/services.ts`)

Puedes modificar los servicios, duraciones y precios:

```typescript
export const services = {
  "lavado-autos": {
    name: "Lavado de Autos Full",
    duration: 120, // minutos
    price: "Desde $25.000",
    // ...
  },
  // ...
};
```

### Horario de Trabajo (`config/site.ts`)

```typescript
businessHours: {
  start: "08:00",
  end: "19:00", // Último trabajo termina a las 19:00
  days: ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
}
```

### Buffer entre Servicios (`config/services.ts`)

```typescript
export const BUFFER_TIME = 30; // minutos entre servicios
```

### Máximo de Días de Anticipación (`config/site.ts`)

```typescript
maxAdvanceDays: 30, // Máximo de días de anticipación para reservar
```

## 🔍 SEO

El sitio está optimizado para SEO con:
- Meta tags optimizados
- Sitemap.xml
- Robots.txt
- Schema.org markup (preparado)
- URLs amigables
- Contenido optimizado para keywords locales

## 📱 Funcionalidades

### Sistema de Reservas

1. Usuario selecciona servicio
2. Selecciona fecha en calendario inline
3. Ve horas disponibles (calculadas desde Google Calendar)
4. Selecciona hora
5. Completa formulario con datos
6. Confirma reserva
7. Sistema:
   - Crea evento en Google Calendar
   - Envía email de confirmación con archivo .ics adjunto
   - Muestra enlace directo a Google Calendar

### Cálculo de Disponibilidad

El sistema calcula automáticamente las horas disponibles considerando:
- Horario de trabajo (8:00 - 19:00, configurable)
- Eventos ya agendados en Google Calendar
- Duración del servicio seleccionado
- Buffer de 30 minutos entre servicios (configurable)
- Fechas pasadas bloqueadas
- Horas pasadas bloqueadas si se selecciona el día actual
- Máximo de días de anticipación (30 días por defecto, configurable)

### Sistema de Emails

- **Reservas**: Email automático con confirmación, archivo .ics y enlace a Google Calendar
- **Contacto**: Email a la empresa y confirmación al cliente
- **Resend**: Servicio de emails (gratis hasta 3,000/mes)

## 🎨 Personalización

### Colores (`tailwind.config.ts`)

Los colores están definidos en la configuración de Tailwind y pueden modificarse fácilmente.

### Contenido

Todo el contenido está parametrizado en los archivos de configuración en `config/`.

## 🚀 Deploy a Producción

### Opción Recomendada: Vercel

1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com) y crea cuenta
3. Importa tu repositorio
4. Vercel detecta Next.js automáticamente
5. Configura las variables de entorno en el dashboard de Vercel
6. Deploy automático en cada push

### Variables de Entorno en Producción

Asegúrate de configurar todas las variables de entorno en tu plataforma de hosting:

- `GOOGLE_CALENDAR_ID`
- `GOOGLE_SERVICE_ACCOUNT_EMAIL`
- `GOOGLE_PRIVATE_KEY`
- `COMPANY_EMAIL`
- `RESEND_API_KEY`
- `NEXT_PUBLIC_SITE_URL` (URL de producción, ej: `https://tu-dominio.vercel.app`)

### Otras Opciones de Hosting

- **Netlify**: Similar a Vercel, también soporta Next.js
- **Render**: Plan gratuito disponible (puede ser más lento)
- **Railway**: Plan gratuito con créditos mensuales

## 🔒 Seguridad

- ⚠️ **NUNCA** subas archivos `.env.local` o `.env` a Git
- ⚠️ **NUNCA** subas credenciales de Google Calendar (archivos JSON) a Git
- Todas las variables sensibles deben estar en variables de entorno
- El archivo `.gitignore` ya está configurado para ignorar estos archivos

## 📝 Licencia

Este proyecto es privado.

## 🤝 Soporte

Para soporte, contacta al equipo de desarrollo.

