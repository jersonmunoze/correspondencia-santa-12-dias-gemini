# Correspondencia de Santa 🎅✉️

Aplicación web navideña desarrollada con **Next.js (App Router)**, **TypeScript** y **Tailwind CSS**, pensada para ejecutarse en **Google Cloud Platform (Cloud Run)**.

Permite escribir cartas dirigidas a Santa Claus, elegir opcionalmente entre **6 personalidades** (*Alegre y divertido*, *Juvenil*, *Formal*, *Pirata*, *Gentleman* o *Kawaii / Tierno*), recibir una postal generada por **Gemini (Vertex AI)** y consultar las cartas recientes almacenadas en **Cloud Firestore** (con un límite de 30 cartas en el buzón).

---

## Arquitectura en GCP

- **Cloud Run**: ejecuta la aplicación Next.js en modo `standalone` dentro de un contenedor Docker multi-etapa en el puerto `8080`.
- **Vertex AI (Gemini)**: genera las respuestas de Santa usando **Application Default Credentials (ADC)**, sin API keys ni archivos JSON de credenciales.
- **Cloud Firestore**: almacena las cartas en la colección `cartas` y alimenta la pestaña **"Cartas recientes"** mediante `GET /api/cartas`.

Para más detalles técnicos, consulta [SPEC.md](./SPEC.md).

---

## Requisitos previos

- **Node.js 22+** y **npm**
- **Google Cloud CLI (`gcloud`)**
- Un proyecto en **Google Cloud Platform** con facturación activa

---

## Cómo levantar la aplicación en local

1. **Clonar el repositorio e instalar dependencias**:
   ```bash
   git clone <URL_DEL_REPOSITORIO>
   cd <CARPETA_DEL_PROYECTO>
   npm install
   ```

2. **Configurar las variables de entorno**:
   Crea un archivo `.env` en la raíz del proyecto (este archivo está ignorado en `.gitignore`):
   ```env
   GOOGLE_CLOUD_PROJECT=<TU_PROJECT_ID>
   ```

3. **Autenticar Application Default Credentials (ADC)** para que el servidor local pueda conectarse a Vertex AI y Firestore:
   ```bash
   gcloud auth application-default login
   gcloud config set project <TU_PROJECT_ID>
   ```

4. **Iniciar en modo desarrollo**:
   ```bash
   npm run dev
   ```
   Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

5. *(Opcional)* **Probar localmente en modo `standalone` (igual que en Cloud Run)**:
   ```bash
   npm run build
   cp -r .next/static .next/standalone/.next/static
   cp -r public .next/standalone/public
   PORT=8080 HOSTNAME=0.0.0.0 node .next/standalone/server.js
   ```
   Abre [http://localhost:8080](http://localhost:8080).

---

## Cómo desplegar en Google Cloud Platform (Cloud Run)

1. **Iniciar sesión y seleccionar tu proyecto**:
   ```bash
   gcloud auth login
   gcloud config set project <TU_PROJECT_ID>
   ```

2. **Habilitar las APIs necesarias**:
   ```bash
   gcloud services enable \
     run.googleapis.com \
     cloudbuild.googleapis.com \
     artifactregistry.googleapis.com \
     aiplatform.googleapis.com \
     firestore.googleapis.com \
     --project=<TU_PROJECT_ID>
   ```

3. **Crear la base de datos Firestore** *(si aún no existe en el proyecto)*:
   ```bash
   gcloud firestore databases create \
     --location=<TU_REGION> \
     --type=firestore-native \
     --project=<TU_PROJECT_ID>
   ```

4. **Asignar permisos de Vertex AI y Firestore** a la cuenta de servicio que usará Cloud Run (por defecto `<PROJECT_NUMBER>-compute@developer.gserviceaccount.com`):
   ```bash
   gcloud projects add-iam-policy-binding <TU_PROJECT_ID> \
     --member="serviceAccount:<PROJECT_NUMBER>-compute@developer.gserviceaccount.com" \
     --role="roles/aiplatform.user"

   gcloud projects add-iam-policy-binding <TU_PROJECT_ID> \
     --member="serviceAccount:<PROJECT_NUMBER>-compute@developer.gserviceaccount.com" \
     --role="roles/datastore.user"
   ```

5. **Desplegar en Cloud Run desde el código fuente**:
   ```bash
   gcloud run deploy <NOMBRE_DEL_SERVICIO> \
     --source . \
     --project=<TU_PROJECT_ID> \
     --region=<TU_REGION> \
     --allow-unauthenticated \
     --port=8080 \
     --set-env-vars=GOOGLE_CLOUD_PROJECT=<TU_PROJECT_ID>
   ```

Al finalizar, `gcloud` mostrará la URL pública de tu servicio en Cloud Run.
