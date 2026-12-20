"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  CartaRegistro,
  CartaResumen,
  MAX_CARTA_LENGTH,
  MAX_CIUDAD_LENGTH,
  MAX_NOMBRE_LENGTH,
  PERSONALIDAD_DEFAULT,
  PERSONALIDADES_SANTA,
  PersonalidadSanta,
} from "@/lib/santa";
import {
  CuteElfIcon,
  CuteEnvelopeIcon,
  CuteHeartIcon,
  CuteMailboxIcon,
  CuteReindeerIcon,
  CuteSantaIcon,
  CuteSantaSleighScene,
  CuteStarIcon,
  CuteTreeIcon,
} from "@/components/CuteHolidayIcons";

const SUGERENCIAS_RAPIDAS = [
  {
    etiqueta: "Salud y familia",
    icono: "heart" as const,
    texto:
      "Querido Santa, este año deseo mucha salud, paz y momentos felices junto a mi familia.",
  },
  {
    etiqueta: "Saludos a Rodolfo y elfos",
    icono: "reindeer" as const,
    texto:
      "¡Hola Santa! Mándale un abrazo enorme a Rodolfo y a todos los elfos que trabajan sin descanso en el taller.",
  },
  {
    etiqueta: "Metas cumplidas",
    icono: "star" as const,
    texto:
      "Este año aprendí muchas cosas nuevas, ayudé en casa y traté de ser mejor cada día.",
  },
  {
    etiqueta: "Deseo para mi ciudad",
    icono: "tree" as const,
    texto:
      "Para esta Navidad deseo que en mi ciudad nunca falten la solidaridad, la alegría y los buenos deseos.",
  },
];

const COPOS = [
  { left: "4%", delay: "0s", duration: "13s", size: "0.9rem" },
  { left: "14%", delay: "3s", duration: "16s", size: "1.1rem" },
  { left: "26%", delay: "1.5s", duration: "14s", size: "0.8rem" },
  { left: "39%", delay: "5s", duration: "17s", size: "1.05rem" },
  { left: "53%", delay: "2s", duration: "15s", size: "0.85rem" },
  { left: "67%", delay: "4.2s", duration: "13.5s", size: "1.15rem" },
  { left: "79%", delay: "0.8s", duration: "16.5s", size: "0.95rem" },
  { left: "91%", delay: "2.7s", duration: "14.5s", size: "1rem" },
];

const LUCES = [
  "bg-red-500 shadow-red-500/70",
  "bg-amber-400 shadow-amber-400/70",
  "bg-emerald-400 shadow-emerald-400/70",
  "bg-rose-400 shadow-rose-400/70",
  "bg-yellow-300 shadow-yellow-300/70",
  "bg-emerald-500 shadow-emerald-500/70",
  "bg-red-500 shadow-red-500/70",
  "bg-amber-400 shadow-amber-400/70",
  "bg-emerald-400 shadow-emerald-400/70",
  "bg-rose-400 shadow-rose-400/70",
  "bg-yellow-300 shadow-yellow-300/70",
  "bg-emerald-500 shadow-emerald-500/70",
];

type PestanaActiva = "postal" | "recientes";

function formatearFecha(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso));
  } catch {
    return "";
  }
}

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [usarPersonalidad, setUsarPersonalidad] = useState(true);
  const [personalidad, setPersonalidad] =
    useState<PersonalidadSanta>(PERSONALIDAD_DEFAULT);
  const [carta, setCarta] = useState("");
  const [errorForm, setErrorForm] = useState<string | null>(null);

  const [enviando, setEnviando] = useState(false);
  const [cargandoRecientes, setCargandoRecientes] = useState(true);
  const [postalActual, setPostalActual] = useState<CartaRegistro | null>(null);
  const [cartasRecientes, setCartasRecientes] = useState<CartaResumen[]>([]);
  const [pestana, setPestana] = useState<PestanaActiva>("postal");

  const buzonRef = useRef<HTMLElement | null>(null);

  const cargarRecientes = useCallback(async () => {
    try {
      const res = await fetch("/api/cartas", { cache: "no-store" });
      if (!res.ok) return;
      const data = (await res.json()) as { cartas?: CartaResumen[] };
      if (Array.isArray(data.cartas)) {
        setCartasRecientes(data.cartas);
      }
    } catch {
      // Si falla la carga inicial silenciosa, el usuario podrá reintentar al enviar
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    void cargarRecientes();
  }, [cargarRecientes]);

  const aplicarSugerencia = (textoSugerido: string) => {
    setErrorForm(null);
    setCarta((prev) => {
      const actual = prev.trim();
      if (!actual) return textoSugerido.slice(0, MAX_CARTA_LENGTH);
      const combinado = `${actual} ${textoSugerido}`;
      return combinado.slice(0, MAX_CARTA_LENGTH);
    });
  };

  const manejarEnvio = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorForm(null);

    const nombreLimpio = nombre.trim();
    const ciudadLimpia = ciudad.trim();
    const cartaLimpia = carta.trim();

    if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
      setErrorForm(
        "Por favor completa tu nombre, tu ciudad y tu carta antes de enviarla al Polo Norte."
      );
      return;
    }

    if (cartaLimpia.length > MAX_CARTA_LENGTH) {
      setErrorForm(
        `Tu carta tiene ${cartaLimpia.length} caracteres y el máximo permitido es ${MAX_CARTA_LENGTH}.`
      );
      return;
    }

    setEnviando(true);
    setPestana("postal");

    if (window.innerWidth < 1024) {
      buzonRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    const inicio = Date.now();

    try {
      const res = await fetch("/api/carta", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: nombreLimpio,
          ciudad: ciudadLimpia,
          personalidad: usarPersonalidad ? personalidad : null,
          carta: cartaLimpia,
        }),
      });

      const rawText = await res.text();
      let data: { carta?: CartaRegistro; error?: string } = {};
      if (rawText) {
        try {
          data = JSON.parse(rawText) as {
            carta?: CartaRegistro;
            error?: string;
          };
        } catch {
          // La respuesta no fue JSON (por ejemplo, un proxy o error 502/403)
        }
      }

      const transcurrido = Date.now() - inicio;
      if (transcurrido < 850) {
        await new Promise((r) => setTimeout(r, 850 - transcurrido));
      }

      if (!res.ok || !data.carta) {
        setErrorForm(
          data.error ??
            `No pudimos entregar tu carta (HTTP ${res.status}). Intenta nuevamente.`
        );
        return;
      }

      setPostalActual(data.carta);
      setCartasRecientes((prev) =>
        [
          {
            id: data.carta!.id,
            nombre: data.carta!.nombre,
            ciudad: data.carta!.ciudad,
            respuesta: data.carta!.respuesta,
            createdAt: data.carta!.createdAt,
          },
          ...prev.filter((item) => item.id !== data.carta!.id),
        ].slice(0, 20)
      );
      setCarta("");
    } catch {
      setErrorForm(
        "Hubo un problema de conexión con el Polo Norte. Intenta de nuevo."
      );
    } finally {
      setEnviando(false);
    }
  };

  const caracteresRestantes = MAX_CARTA_LENGTH - carta.length;

  return (
    <div className="relative min-h-screen overflow-x-hidden pb-6">
      {/* Copos de nieve decorativos */}
      <div aria-hidden="true">
        {COPOS.map((copo, idx) => (
          <span
            key={idx}
            className="snowflake"
            style={{
              left: copo.left,
              animationDelay: copo.delay,
              animationDuration: copo.duration,
              fontSize: copo.size,
            }}
          >
            ❄
          </span>
        ))}
      </div>

      {/* Guirnalda superior de luces navideñas */}
      <div
        aria-hidden="true"
        className="relative z-10 flex items-center justify-center gap-4 border-b border-amber-200/15 bg-[#0a130f]/80 px-4 py-2.5 backdrop-blur-sm sm:gap-7"
      >
        {LUCES.map((clase, i) => (
          <span
            key={i}
            className={`holiday-light h-2.5 w-2.5 rounded-full shadow-[0_0_10px_2px] ${clase}`}
            style={{ animationDelay: `${(i % 4) * 0.45}s` }}
          />
        ))}
      </div>

      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-4 sm:px-6 lg:px-8 lg:pt-5">
        {/* Trineo de Santa cruzando periódicamente sobre el título */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-9 z-20 overflow-hidden sm:top-10"
        >
          <div className="sleigh-fly inline-block drop-shadow-[0_4px_12px_rgba(251,191,36,0.35)]">
            <CuteSantaSleighScene className="h-10 w-40 sm:h-12 sm:w-48" />
          </div>
        </div>

        {/* Encabezado */}
        <header className="mb-4 text-center lg:mb-5">
          <div className="mb-1.5 inline-flex items-center gap-2 rounded-full border border-amber-300/35 bg-amber-950/50 px-3.5 py-0.5 text-[11px] font-semibold tracking-wider text-amber-200 uppercase">
            <CuteTreeIcon className="h-3.5 w-3.5" />
            Servicio Postal Oficial del Polo Norte
            <CuteStarIcon className="h-3.5 w-3.5" />
          </div>
          <div className="flex items-center justify-center gap-2.5">
            <CuteSantaIcon className="float-slow hidden h-10 w-10 sm:block" />
            <h1 className="font-serif text-2xl font-bold tracking-tight text-[#fffaf0] sm:text-4xl">
              La Correspondencia de Santa
            </h1>
          </div>
          <p className="mx-auto mt-1.5 max-w-2xl text-xs leading-relaxed text-emerald-100/90 sm:text-sm">
            Escribe tu carta con tus deseos y saludos navideños. Los elfos la
            llevarán directo al taller para que Santa te responda en una postal
            personalizada.
          </p>
        </header>

        {/* Diseño en dos paneles */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-7">
          {/* Panel Izquierdo: Formulario */}
          <section
            aria-labelledby="titulo-formulario"
            className="rounded-2xl bg-[#fffaf0] p-1.5 text-stone-900 shadow-2xl shadow-black/50 lg:col-span-5"
          >
            <div className="airmail-border rounded-xl p-1">
              <div className="rounded-lg bg-[#fffaf0] p-4 sm:p-5">
                <div className="mb-3.5 flex items-center justify-between border-b border-stone-200 pb-2.5">
                  <div>
                    <h2
                      id="titulo-formulario"
                      className="font-serif text-lg font-bold text-red-900 sm:text-xl"
                    >
                      Escribe tu carta
                    </h2>
                    <p className="text-xs font-medium text-stone-600">
                      Envío urgente por trineo expreso
                    </p>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-dashed border-red-800/35 bg-red-50 shadow-sm">
                    <CuteEnvelopeIcon className="h-7 w-7" />
                  </span>
                </div>

                <form onSubmit={manejarEnvio} noValidate className="space-y-3">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="nombre"
                        className="mb-1 block text-xs font-semibold text-stone-800 sm:text-sm"
                      >
                        Tu nombre
                      </label>
                      <input
                        id="nombre"
                        name="nombre"
                        type="text"
                        required
                        maxLength={MAX_NOMBRE_LENGTH}
                        value={nombre}
                        onChange={(e) => {
                          setNombre(e.target.value);
                          if (errorForm) setErrorForm(null);
                        }}
                        placeholder="Ej. Sofía Martínez"
                        className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-red-700 focus:ring-2 focus:ring-red-700/20 focus:outline-none sm:text-base"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ciudad"
                        className="mb-1 block text-xs font-semibold text-stone-800 sm:text-sm"
                      >
                        Tu ciudad
                      </label>
                      <input
                        id="ciudad"
                        name="ciudad"
                        type="text"
                        required
                        maxLength={MAX_CIUDAD_LENGTH}
                        value={ciudad}
                        onChange={(e) => {
                          setCiudad(e.target.value);
                          if (errorForm) setErrorForm(null);
                        }}
                        placeholder="Ej. Santiago, Madrid..."
                        className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus:border-red-700 focus:ring-2 focus:ring-red-700/20 focus:outline-none sm:text-base"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between gap-2">
                      <label
                        htmlFor="personalidad"
                        className="block text-xs font-semibold text-stone-800 sm:text-sm"
                      >
                        Personalidad de Santa{" "}
                        <span className="font-normal text-stone-500">
                          (opcional)
                        </span>
                      </label>
                      <label className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-stone-700 select-none">
                        <input
                          type="checkbox"
                          checked={usarPersonalidad}
                          onChange={(e) =>
                            setUsarPersonalidad(e.target.checked)
                          }
                          className="h-3.5 w-3.5 rounded border-stone-300 accent-red-800"
                        />
                        <span>Activar</span>
                      </label>
                    </div>
                    <select
                      id="personalidad"
                      name="personalidad"
                      disabled={!usarPersonalidad}
                      value={personalidad}
                      onChange={(e) =>
                        setPersonalidad(e.target.value as PersonalidadSanta)
                      }
                      className="w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-red-700 focus:ring-2 focus:ring-red-700/20 focus:outline-none disabled:cursor-not-allowed disabled:bg-stone-100 disabled:text-stone-400 sm:text-base"
                    >
                      {PERSONALIDADES_SANTA.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.nombre} — {p.descripcion}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between">
                      <label
                        htmlFor="carta"
                        className="block text-xs font-semibold text-stone-800 sm:text-sm"
                      >
                        Tu carta para Santa
                      </label>
                      <span
                        className={`text-xs font-semibold tabular-nums ${
                          caracteresRestantes <= 40
                            ? "text-red-700"
                            : "text-stone-600"
                        }`}
                      >
                        {carta.length} / {MAX_CARTA_LENGTH}
                      </span>
                    </div>
                    <textarea
                      id="carta"
                      name="carta"
                      required
                      rows={3}
                      maxLength={MAX_CARTA_LENGTH}
                      value={carta}
                      onChange={(e) => {
                        setCarta(e.target.value);
                        if (errorForm) setErrorForm(null);
                      }}
                      placeholder="Querido Santa, este año quiero contarte..."
                      className="min-h-[82px] w-full resize-y rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm leading-relaxed text-stone-900 placeholder:text-stone-400 focus:border-red-700 focus:ring-2 focus:ring-red-700/20 focus:outline-none sm:text-base"
                    />
                  </div>

                  {/* Chips de sugerencias rápidas */}
                  <div>
                    <p className="mb-1.5 text-[11px] font-semibold tracking-wide text-stone-700 uppercase">
                      Ideas rápidas para tu carta
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {SUGERENCIAS_RAPIDAS.map((sug) => (
                        <button
                          key={sug.etiqueta}
                          type="button"
                          onClick={() => aplicarSugerencia(sug.texto)}
                          className="inline-flex items-center gap-1 rounded-full border border-emerald-800/25 bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-900 transition hover:border-emerald-800/50 hover:bg-emerald-100 focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:outline-none active:scale-[0.98]"
                        >
                          {sug.icono === "heart" && (
                            <CuteHeartIcon className="h-3.5 w-3.5" />
                          )}
                          {sug.icono === "reindeer" && (
                            <CuteReindeerIcon className="h-4 w-4" />
                          )}
                          {sug.icono === "star" && (
                            <CuteStarIcon className="h-3.5 w-3.5" />
                          )}
                          {sug.icono === "tree" && (
                            <CuteTreeIcon className="h-3.5 w-3.5" />
                          )}
                          <span>{sug.etiqueta}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {errorForm && (
                    <div
                      role="alert"
                      className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-900"
                    >
                      {errorForm}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={enviando}
                    className="flex w-full items-center justify-center gap-2.5 rounded-xl bg-red-800 px-5 py-3 text-sm font-bold text-white shadow-md shadow-red-950/25 transition hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-amber-400 focus-visible:ring-offset-2 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-70 sm:text-base"
                  >
                    {enviando ? (
                      <CuteElfIcon className="h-6 w-6" />
                    ) : (
                      <CuteSantaIcon className="h-6 w-6" />
                    )}
                    <span>
                      {enviando
                        ? "Enviando al Polo Norte..."
                        : "Enviar carta al Polo Norte"}
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </section>

          {/* Panel Derecho: Buzón Postal Navideño */}
          <section
            ref={buzonRef}
            aria-labelledby="titulo-buzon"
            className="rounded-2xl border border-amber-200/25 bg-[#13261e]/82 p-4 shadow-2xl shadow-black/60 backdrop-blur-md sm:p-6 lg:col-span-7"
          >
            <div className="mb-5 flex flex-col gap-3 border-b border-amber-200/15 pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <CuteMailboxIcon className="h-9 w-9 shrink-0" />
                <div>
                  <h2
                    id="titulo-buzon"
                    className="font-serif text-xl font-bold text-[#fffaf0] sm:text-2xl"
                  >
                    Buzón Postal Navideño
                  </h2>
                  <p className="text-xs text-emerald-100/80">
                    Correspondencia recibida desde el taller de Santa
                  </p>
                </div>
              </div>

              {/* Pestañas */}
              <div
                role="tablist"
                aria-label="Secciones del buzón"
                className="inline-flex rounded-xl bg-[#0b1712] p-1 ring-1 ring-amber-200/15"
              >
                <button
                  role="tab"
                  type="button"
                  aria-selected={pestana === "postal"}
                  onClick={() => setPestana("postal")}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none sm:text-sm ${
                    pestana === "postal"
                      ? "bg-amber-400 text-stone-950 shadow-sm"
                      : "text-emerald-100 hover:text-white"
                  }`}
                >
                  Postal de Santa
                </button>
                <button
                  role="tab"
                  type="button"
                  aria-selected={pestana === "recientes"}
                  onClick={() => {
                    setPestana("recientes");
                    void cargarRecientes();
                  }}
                  className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:outline-none sm:text-sm ${
                    pestana === "recientes"
                      ? "bg-amber-400 text-stone-950 shadow-sm"
                      : "text-emerald-100 hover:text-white"
                  }`}
                >
                  <span>Cartas recientes</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[11px] font-bold tabular-nums ${
                      pestana === "recientes"
                        ? "bg-stone-900/15 text-stone-950"
                        : "bg-emerald-900 text-amber-200"
                    }`}
                  >
                    {cartasRecientes.length}
                  </span>
                </button>
              </div>
            </div>

            {/* Contenido de pestaña Postal de Santa */}
            {pestana === "postal" && (
              <div role="tabpanel" aria-label="Postal de Santa">
                {enviando ? (
                  <div className="flex min-h-[360px] flex-col items-center justify-center rounded-xl border border-amber-300/25 bg-[#0d1c16] p-8 text-center">
                    <div className="float-slow mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-red-900/35 ring-2 ring-amber-300/40">
                      <CuteElfIcon className="h-14 w-14" />
                    </div>
                    <p className="font-serif text-xl font-bold text-amber-200">
                      Los elfos están entregando tu carta...
                    </p>
                    <p className="mt-2 max-w-sm text-sm text-emerald-100/80">
                      Rodolfo está iluminando la pista del taller y Santa ya
                      prepara su pluma dorada para responderte.
                    </p>
                  </div>
                ) : postalActual ? (
                  <article className="rounded-xl bg-[#fdf6e7] p-1 text-stone-900 shadow-xl">
                    <div className="rounded-lg border-2 border-dashed border-amber-700/35 p-5 sm:p-7">
                      {/* Cabecera de postal con estampilla y matasellos */}
                      <div className="mb-5 flex flex-wrap items-start justify-between gap-4 border-b border-amber-900/15 pb-4">
                        <div>
                          <p className="text-xs font-bold tracking-widest text-red-800 uppercase">
                            Postal Oficial • Polo Norte
                          </p>
                          <h3 className="mt-1 font-serif text-xl font-bold text-stone-900 sm:text-2xl">
                            Para {postalActual.nombre}
                          </h3>
                          <p className="text-sm font-medium text-stone-600">
                            Destino: {postalActual.ciudad} •{" "}
                            {formatearFecha(postalActual.createdAt)}
                          </p>
                        </div>

                        {/* Estampilla navideña */}
                        <div className="flex items-center gap-3">
                          <div
                            aria-hidden="true"
                            className="hidden h-14 w-14 flex-col items-center justify-center rounded-full border-2 border-red-800/45 text-[10px] font-bold tracking-tight text-red-900/80 uppercase sm:flex"
                          >
                            <span>POLO</span>
                            <span>NORTE</span>
                          </div>
                          <div
                            aria-hidden="true"
                            className="flex h-16 w-14 flex-col items-center justify-center rounded border-2 border-dotted border-amber-200/70 bg-red-800 text-white shadow-sm"
                          >
                            <CuteReindeerIcon className="h-9 w-9" />
                            <span className="text-[9px] font-bold tracking-wider uppercase">
                              25 DIC
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Cuerpo de la respuesta de Santa */}
                      <div className="space-y-3 whitespace-pre-line text-sm leading-relaxed text-stone-800 sm:text-base">
                        {postalActual.respuesta}
                      </div>

                      {/* Referencia de la carta enviada */}
                      {postalActual.carta && (
                        <div className="mt-6 rounded-lg border border-amber-900/15 bg-amber-100/50 p-3.5 text-xs text-stone-700 sm:text-sm">
                          <span className="font-bold text-stone-900">
                            Tu carta enviada:
                          </span>{" "}
                          “{postalActual.carta}”
                        </div>
                      )}
                    </div>
                  </article>
                ) : (
                  <div className="flex min-h-[360px] flex-col items-center justify-center rounded-xl border border-dashed border-amber-200/25 bg-[#0e1d17]/70 p-8 text-center">
                    <CuteStarIcon className="float-slow mb-3 h-12 w-12" />
                    <h3 className="font-serif text-xl font-bold text-amber-100">
                      Tu postal aparecerá aquí
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-emerald-100/80">
                      Completa el formulario de la izquierda y presiona{" "}
                      <strong className="text-amber-200">
                        “Enviar carta al Polo Norte”
                      </strong>{" "}
                      para recibir la respuesta personalizada de Santa Claus.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Contenido de pestaña Cartas recientes */}
            {pestana === "recientes" && (
              <div role="tabpanel" aria-label="Cartas recientes">
                {cargandoRecientes ? (
                  <p className="py-12 text-center text-sm text-emerald-100/80">
                    Revisando el saco de correspondencia...
                  </p>
                ) : cartasRecientes.length === 0 ? (
                  <div className="flex min-h-[320px] flex-col items-center justify-center rounded-xl border border-dashed border-amber-200/25 bg-[#0e1d17]/70 p-8 text-center">
                    <CuteMailboxIcon className="mb-3 h-12 w-12" />
                    <p className="font-serif text-lg font-bold text-amber-100">
                      Aún no hay cartas en el buzón
                    </p>
                    <p className="mt-1.5 max-w-sm text-sm text-emerald-100/80">
                      Sé la primera persona en enviar su carta al Polo Norte hoy.
                    </p>
                  </div>
                ) : (
                  <ul className="max-h-[520px] space-y-3 overflow-y-auto pr-1">
                    {cartasRecientes.map((item) => (
                      <li
                        key={item.id}
                        className="rounded-xl border border-amber-200/15 bg-[#fffaf0] p-4 text-stone-900 shadow-sm transition hover:border-amber-400"
                      >
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-serif text-base font-bold text-red-900">
                            {item.nombre}{" "}
                            <span className="font-sans text-xs font-semibold text-stone-600">
                              desde {item.ciudad}
                            </span>
                          </p>
                          <time
                            dateTime={item.createdAt}
                            className="text-xs font-medium text-stone-500"
                          >
                            {formatearFecha(item.createdAt)}
                          </time>
                        </div>

                        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-stone-700">
                          “{item.respuesta}”
                        </p>

                        <div className="mt-3 flex justify-end">
                          <button
                            type="button"
                            onClick={() => {
                              setPostalActual(item);
                              setPestana("postal");
                            }}
                            className="text-xs font-bold text-emerald-800 underline decoration-emerald-800/40 underline-offset-4 hover:text-emerald-950 focus-visible:ring-2 focus-visible:ring-emerald-700 focus-visible:outline-none"
                          >
                            Ver postal de Santa →
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </section>
        </div>
      </main>
    </div>
  );
}
