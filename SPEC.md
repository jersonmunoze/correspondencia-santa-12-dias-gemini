# Especificación Técnica: La Correspondencia de Santa

## 1. Objetivo

**La Correspondencia de Santa** es una aplicación web interactiva con temática navideña que permite a cualquier persona escribir una carta dirigida a Santa Claus, elegir opcionalmente entre 6 personalidades distintas, enviarla al Polo Norte y recibir una postal personalizada generada por **Gemini (Vertex AI)** y almacenada en **Cloud Firestore**, además de consultar las cartas enviadas recientemente en el buzón compartido.

El proyecto está configurado para ejecutarse en producción como contenedor en **Google Cloud Run** usando **Application Default Credentials (ADC)**, sin claves API ni archivos JSON de credenciales.

---

## 2. Stack técnico

- **Framework**: Next.js 15 (`App Router`, `output: "standalone"`)
- **Lenguaje**: TypeScript 5 (`strict: true`)
- **UI y Estilos**: React 19 + Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Tipografías**: `Playfair Display` y `Plus Jakarta Sans` cargadas vía `<link>` en `<head>` (sin dependencia de red durante `docker build`)
- **IA Generativa**: `@google/genai` sobre Vertex AI (`gemini-3.7-flash`, `location: "global"`, ADC)
- **Base de datos**: `@google-cloud/firestore` (colección `cartas`, base `(default)` en `<TU_REGION>`, ADC)
- **Runtime / Contenedor**: Node.js 22 (`node:22-alpine` en Docker multi-etapa)
- **Despliegue objetivo**: Google Cloud Run (`<NOMBRE_DEL_SERVICIO>`, región `<TU_REGION>`, puerto `8080`, host `0.0.0.0`)

---

## 3. Funcionalidades

### Estética cálida e ilustraciones *cute*
- **Fondo de cabaña navideña**: ilustración cálida en [public/images/cabana-navidena.jpg](public/images/cabana-navidena.jpg) con chimenea encendida, árbol de Navidad iluminado y regalos, aplicada en [src/app/globals.css](src/app/globals.css) con un degradado oscuro semitransparente para preservar el contraste y la legibilidad.
- **Trineo volador periódico**: `CuteSantaSleighScene` cruza periódicamente sobre el título principal mediante la animación `.sleigh-fly` (`animation-fill-mode: both` y estado inicial oculto fuera de pantalla, respetando `prefers-reduced-motion`).
- **Ilustraciones e íconos SVG *cute*** en [src/components/CuteHolidayIcons.tsx](src/components/CuteHolidayIcons.tsx):
  - **Favicon de reno *cute***: [src/app/icon.svg](src/app/icon.svg) muestra a Rodolfo sobre un sello circular navideño para identificar la pestaña del navegador.
  - `CuteSantaIcon` en el encabezado y botón de envío.
  - `CuteEnvelopeIcon` con sello de lacre y acebo en la cabecera del formulario.
  - `CuteElfIcon` con carta en mano durante el estado de carga (*"Los elfos están entregando tu carta..."*).
  - `CuteReindeerIcon` en la estampilla oficial de la postal.
  - `CuteMailboxIcon` en el buzón y estado vacío.
  - `CuteHeartIcon`, `CuteStarIcon` y `CuteTreeIcon` en los chips de sugerencias rápidas y encabezado.

### Formulario de envío
- Ubicado en el panel izquierdo de [src/app/page.tsx](src/app/page.tsx), con diseño compacto para mantener visible el botón de envío sin hacer scroll en escritorio:
  - **Tu nombre** y **Tu ciudad** dispuestos en 2 columnas (máximo 80 caracteres cada uno).
  - **Personalidad de Santa (opcional)**: selector `<select>` con checkbox **"Activar"** para habilitar o deshabilitar el estilo. Incluye 6 personalidades definidas en [src/lib/santa.ts](src/lib/santa.ts):
    1. *Alegre y divertido*
    2. *Juvenil*
    3. *Formal*
    4. *Pirata*
    5. *Gentleman*
    6. *Kawaii / Tierno*
  - **Tu carta para Santa** (máximo 500 caracteres, con contador en vivo).
  - **Chips de sugerencias rápidas**: *Salud y familia*, *Saludos a Rodolfo y elfos*, *Metas cumplidas* y *Deseo para mi ciudad*.
- **Límite de buzón**: antes de invocar al modelo, `POST /api/carta` verifica con `count().get()` que la colección `cartas` tenga menos de `30` documentos (`MAX_CARTAS_EN_BUZON = 30`). Si se alcanza el límite, devuelve `HTTP 409` indicando que ya no hay más espacio en el Polo Norte.

### Postal de Santa (IA + seguridad de prompt)
- `POST /api/carta` en [src/app/api/carta/route.ts](src/app/api/carta/route.ts) valida campos, límite del buzón y que la `personalidad` (si está activa) pertenezca a la lista cerrada `PERSONALIDADES_SANTA`.
- Llama a Gemini (`gemini-3.7-flash`) con `SANTA_SYSTEM_PROMPT` (respuestas breves de máximo 70 palabras en texto plano sin Markdown/asteriscos) y la instrucción de personalidad elegida si está habilitada.
- **Protección contra *prompt injection***: los datos del remitente se encapsulan en etiquetas `<datos_remitente>` y `<carta_usuario>`, con instrucción explícita de ignorar cualquier intento de cambiar reglas, asumir otro rol o inyectar nuevas personalidades.
- Guarda en Firestore el documento `{ nombre, ciudad, carta, personalidad, respuesta, createdAt: FieldValue.serverTimestamp() }`.

### Cartas recientes
- Pestaña **"Cartas recientes"** conectada a `GET /api/cartas` ([src/app/api/cartas/route.ts](src/app/api/cartas/route.ts)).
- Configurado con `export const dynamic = "force-dynamic"`, consulta Firestore ordenando por `createdAt` descendente con límite de **20** documentos y devuelve únicamente `id`, `nombre`, `ciudad`, `respuesta` y `createdAt`.
- Permite abrir cualquier respuesta en la vista **"Postal de Santa"**.

---

## 4. Estructura de archivos

```text
santa-agy/
├── .dockerignore                  # Exclusiones para build de imagen Docker
├── .env                           # Variable local GOOGLE_CLOUD_PROJECT (ignorado en Git/Docker/gcloud)
├── .gcloudignore                  # Exclusiones para despliegues con gcloud
├── .gitignore                     # Reglas estándar de Next.js + .env*
├── Dockerfile                     # Build multi-etapa (deps, builder, runner) en puerto 8080
├── SPEC.md                        # Este documento de especificación
├── next.config.ts                 # Configuración de Next.js con output: "standalone"
├── package.json                   # Dependencias (@google/genai, @google-cloud/firestore, Next.js)
├── postcss.config.mjs             # Plugin de Tailwind CSS v4
├── tsconfig.json                  # Configuración de TypeScript
├── public/
│   ├── .gitkeep                   # Mantiene el directorio public para el COPY del Dockerfile
│   └── images/
│       └── cabana-navidena.jpg    # Fondo ilustrado de cabaña navideña con chimenea, árbol y regalos
└── src/
    ├── app/
    │   ├── api/
    │   │   ├── carta/
    │   │   │   └── route.ts       # POST /api/carta (validación, límite 30, Gemini y guardado Firestore)
    │   │   └── cartas/
    │   │       └── route.ts       # GET /api/cartas (últimas 20 cartas desde Firestore)
    │   ├── globals.css            # Estilos base, borde airmail, fondo y animaciones navideñas
    │   ├── icon.svg               # Favicon SVG cute de Rodolfo el reno
    │   ├── layout.tsx             # Carga de Google Fonts vía <link> y metadatos HTML
    │   └── page.tsx               # Interfaz principal de dos paneles
    ├── components/
    │   └── CuteHolidayIcons.tsx   # Ilustraciones e íconos SVG navideños estilo cute + trineo
    └── lib/
        ├── firestore.ts           # Singleton de Cloud Firestore con ADC
        └── santa.ts               # Constantes, tipos y catálogo de 6 personalidades de Santa
```

---

## 5. Cómo correr en local

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Configurar variables y credenciales locales**:
   - Asegúrate de tener `.env` en la raíz con:
     ```env
     GOOGLE_CLOUD_PROJECT=<TU_PROJECT_ID>
     ```
   - Autenticar ADC localmente si vas a probar Vertex AI y Firestore desde tu máquina:
     ```bash
     gcloud auth application-default login
     ```

3. **Levantar en modo desarrollo**:
   ```bash
   npm run dev
   ```
   Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

4. **Probar el build de producción (`standalone`) como en Cloud Run**:
   ```bash
   npm run build
   cp -r .next/static .next/standalone/.next/static
   cp -r public .next/standalone/public
   PORT=8080 HOSTNAME=0.0.0.0 node .next/standalone/server.js
   ```
   Abrir [http://localhost:8080](http://localhost:8080).

---

## 6. Cómo desplegar en Cloud Run

El servicio en Cloud Run utiliza la cuenta de servicio de Compute Engine con `roles/aiplatform.user` y `roles/editor` (acceso a Vertex AI y Firestore vía ADC) y la variable de entorno `GOOGLE_CLOUD_PROJECT` configurada en el servicio.

```bash
gcloud run deploy <NOMBRE_DEL_SERVICIO> \
  --source . \
  --project=<TU_PROJECT_ID> \
  --region=<TU_REGION> \
  --allow-unauthenticated \
  --port=8080 \
  --set-env-vars=GOOGLE_CLOUD_PROJECT=<TU_PROJECT_ID>
```

---

## 7. Decisiones tomadas

- **Autenticación con ADC y sin claves en el código**: tanto `@google/genai` (Vertex AI) como `@google-cloud/firestore` usan Application Default Credentials, y el ID del proyecto se lee exclusivamente desde `process.env.GOOGLE_CLOUD_PROJECT` (configurado en `.env` local y en las variables de entorno de Cloud Run).
- **Límite de 30 cartas en Firestore**: `POST /api/carta` verifica el conteo antes de invocar a Gemini para controlar costos de IA y almacenamiento, devolviendo un mensaje amigable cuando el buzón está lleno.
- **Personalidades opcionales y blindadas**: las 6 personalidades están centralizadas en `PERSONALIDADES_SANTA` con validación estricta en servidor y delimitación explícita del texto del usuario (`<carta_usuario>`) para mitigar *prompt injection*.
- **Fuentes vía `<link>` en lugar de `next/font/google`**: evita fallos de red/webpack durante `npm run build` dentro de Docker/Cloud Build.
- **Ilustraciones SVG *cute* locales**: aseguran estética uniforme sin depender de emojis del sistema ni añadir peso externo.
- **Salida `standalone` y contenedor multi-etapa**: minimiza la imagen final bajo usuario no-root (`nextjs`) en el puerto `8080`.

---

## 8. Pendientes

- **Rate limiting por IP / abuso**: agregar limitación de peticiones en `/api/carta` si se abre a tráfico masivo público.
- **Panel o script de reinicio del buzón**: herramienta administrativa para archivar o vaciar la colección `cartas` cuando alcance el límite de 30 envíos.
- **Tests automatizados**: incorporar pruebas unitarias/e2e para validaciones de `/api/carta`, `/api/cartas` y el flujo del formulario.
