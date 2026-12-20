import { Timestamp } from "@google-cloud/firestore";
import { NextResponse } from "next/server";
import { COLECCION_CARTAS, obtenerFirestore } from "@/lib/firestore";
import { CartaResumen } from "@/lib/santa";

export const dynamic = "force-dynamic";

const LIMITE_CARTAS_RECIENTES = 20;

function formatearTimestamp(valor: unknown): string {
  if (valor instanceof Timestamp) {
    return valor.toDate().toISOString();
  }
  if (
    valor &&
    typeof valor === "object" &&
    "toDate" in valor &&
    typeof (valor as { toDate: unknown }).toDate === "function"
  ) {
    return (valor as { toDate: () => Date }).toDate().toISOString();
  }
  if (typeof valor === "string") {
    return valor;
  }
  return new Date().toISOString();
}

export async function GET() {
  try {
    const db = obtenerFirestore();
    const snapshot = await db
      .collection(COLECCION_CARTAS)
      .orderBy("createdAt", "desc")
      .limit(LIMITE_CARTAS_RECIENTES)
      .get();

    const cartas: CartaResumen[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        nombre: typeof data.nombre === "string" ? data.nombre : "",
        ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
        respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
        createdAt: formatearTimestamp(data.createdAt),
      };
    });

    return NextResponse.json(
      { cartas },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Error consultando /api/cartas:", error);
    return NextResponse.json(
      { error: "No pudimos consultar las cartas recientes en este momento." },
      { status: 500 }
    );
  }
}
