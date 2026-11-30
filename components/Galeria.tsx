"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef, useState } from "react";

export type Captura = { url: string; texto: string };
export type Formato = "web" | "movil" | "video";

type Props = { proyecto: string; formato: Formato; capturas: Captura[] };

const escenario =
  "rounded-lg bg-[color-mix(in_srgb,var(--lugar)_13%,white)] p-3 sm:p-8";

export default function Galeria({ proyecto, formato, capturas }: Props) {
  const [indice, setIndice] = useState(0);
  const visor = useRef<HTMLDialogElement>(null);
  const total = capturas.length;
  const actual = capturas[indice];
  const girar = (paso: number) => setIndice((i) => (i + paso + total) % total);

  const ampliar = (i: number) => {
    setIndice(i);
    visor.current?.showModal();
  };

  // Botón que contiene una imagen y la abre en el visor.
  const imagen = (i: number, marco: string, ajuste: string) => (
    <button
      type="button"
      onClick={() => ampliar(i)}
      aria-label={`Ampliar: ${capturas[i].texto}`}
      className={`block w-full cursor-zoom-in overflow-hidden ${marco}`}
    >
      <img src={capturas[i].url} alt={`${proyecto}: ${capturas[i].texto}`} loading="lazy" className={ajuste} />
    </button>
  );

  return (
    <div>
      {formato === "web" && (
        <div className={escenario}>
          <div className="overflow-hidden rounded-lg bg-tinta shadow-[0_22px_40px_-24px_rgb(14_21_51/0.7)]">
            <div className="flex items-center gap-3 px-4 py-2.5">
              <span aria-hidden="true" className="flex gap-1.5">
                <i className="size-2.5 rounded-full bg-white/25" />
                <i className="size-2.5 rounded-full bg-white/25" />
                <i className="size-2.5 rounded-full bg-white/25" />
              </span>
              <span aria-live="polite" className="truncate text-xs text-white/80">
                {proyecto} · {actual.texto}
              </span>
            </div>
            {imagen(indice, "aspect-[15/8] bg-white", "size-full object-cover object-left-top")}
          </div>
        </div>
      )}

      {formato === "movil" && (
        <div className={`${escenario} flex items-center justify-center gap-6`}>
          {/* Anterior, actual y siguiente. En pantallas angostas solo se ve la actual. */}
          {(total >= 3 ? [-1, 0, 1] : [0]).map((paso) => {
            const i = (indice + paso + total) % total;
            const centro = paso === 0;
            return (
              <div
                key={paso}
                className={`rounded-[2rem] bg-tinta p-2 shadow-[0_22px_40px_-24px_rgb(14_21_51/0.7)] ${
                  centro ? "w-full max-w-64" : "hidden w-52 opacity-70 transition-opacity hover:opacity-100 md:block"
                }`}
              >
                {imagen(i, "aspect-[5/8] rounded-[1.5rem] bg-black", "size-full object-cover object-top")}
              </div>
            );
          })}
        </div>
      )}

      {formato === "video" && (
        <div className={`${escenario} grid gap-4 sm:grid-cols-3`}>
          {capturas.map((c, i) => {
            // La primera fila son los resultados; de la cuarta en adelante van a todo el ancho.
            const ancha = i >= 3;
            return (
              <figure key={c.url} className={ancha ? "sm:col-span-3" : ""}>
                {imagen(
                  i,
                  `rounded-lg border border-linea ${ancha ? "bg-white p-2" : "aspect-[4/3] bg-black"}`,
                  ancha ? "w-full" : "size-full object-cover",
                )}
                <figcaption className="mt-2 text-center text-sm font-semibold">{c.texto}</figcaption>
              </figure>
            );
          })}
        </div>
      )}

      {formato !== "video" && total > 1 && (
        <ul className="mt-4 flex gap-2 overflow-x-auto p-1 sm:flex-wrap sm:justify-center">
          {capturas.map((c, i) => (
            <li key={c.url} className="shrink-0">
              <button
                type="button"
                onClick={() => setIndice(i)}
                aria-pressed={i === indice}
                className="cursor-pointer rounded-md border border-linea bg-blanco px-3.5 py-2 text-sm font-semibold text-gris transition-colors hover:border-(--lugar) hover:text-tinta aria-pressed:border-(--lugar) aria-pressed:bg-(--lugar) aria-pressed:text-white"
              >
                {c.texto}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Visor ampliado. Se cierra con Esc, con el botón o al hacer clic fuera. */}
      <dialog
        ref={visor}
        aria-label={`Capturas de ${proyecto}`}
        onClick={(e) => e.target === e.currentTarget && visor.current?.close()}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") girar(-1);
          if (e.key === "ArrowRight") girar(1);
        }}
        className="m-auto w-[min(96vw,90rem)] max-w-none rounded-lg bg-blanco p-3 text-tinta backdrop:bg-black/85 sm:p-4"
      >
        <div className="mb-3 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold">
            {actual.texto}
            <span className="ml-3 font-normal text-gris tabular-nums">
              {indice + 1} de {total}
            </span>
          </p>
          <button type="button" onClick={() => visor.current?.close()} className="boton border border-linea !px-4 !py-1.5 text-sm hover:border-tinta">
            Cerrar
          </button>
        </div>
        <img src={actual.url} alt={`${proyecto}: ${actual.texto}`} loading="lazy" className="mx-auto max-h-[75vh] w-auto max-w-full rounded-lg" />
        {total > 1 && (
          <div className="mt-3 flex justify-center gap-3">
            <button type="button" onClick={() => girar(-1)} className="boton border border-linea !px-5 !py-1.5 text-sm hover:border-tinta">
              ← Anterior
            </button>
            <button type="button" onClick={() => girar(1)} className="boton border border-linea !px-5 !py-1.5 text-sm hover:border-tinta">
              Siguiente →
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}
