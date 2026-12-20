import { Firestore } from "@google-cloud/firestore";

export const COLECCION_CARTAS = "cartas";

const PROJECT_ID = process.env.GOOGLE_CLOUD_PROJECT;

const globalFirestore = globalThis as typeof globalThis & {
  __santaFirestore?: Firestore;
};

/**
 * Devuelve una instancia compartida de Cloud Firestore usando
 * Application Default Credentials (ADC), sin claves ni archivos JSON.
 */
export function obtenerFirestore(): Firestore {
  if (!globalFirestore.__santaFirestore) {
    globalFirestore.__santaFirestore = new Firestore(
      PROJECT_ID ? { projectId: PROJECT_ID } : undefined
    );
  }
  return globalFirestore.__santaFirestore;
}
