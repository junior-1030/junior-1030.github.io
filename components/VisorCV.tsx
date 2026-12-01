"use client";

import { useEffect, useRef, useState } from "react";
import { perfil } from "@/data/perfil";

// Botón que muestra el CV en una ventana. La descarga solo ocurre si la persona la pide.
export default function VisorCV({ className }: { className: string }) {
  const ventana = useRef<HTMLDialogElement>(null);
  const [abierto, setAbierto] = useState(false);

  const abrir = () => {
    setAbierto(true);
    ventana.current?.showModal();
  };

  // El enlace junior-1030.github.io/#cv abre el CV directamente.
  useEffect(() => {
    if (window.location.hash === "#cv") abrir();
  }, []);

  return (
    <>
      <button type="button" onClick={abrir} aria-haspopup="dialog" className={`cursor-pointer ${className}`}>
        Ver CV
      </button>

      <dialog
        ref={ventana}
        aria-label={`CV de ${perfil.nombre}`}
        onClose={() => setAbierto(false)}
        onClick={(e) => e.target === e.currentTarget && ventana.current?.close()}
        className="m-auto h-[92dvh] w-[min(96vw,56rem)] max-w-none overflow-hidden rounded-lg bg-blanco p-0 text-tinta backdrop:bg-tinta/80"
      >
        <div className="flex h-full flex-col">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-linea px-4 py-3">
            <p className="titulo text-base">Mi CV</p>
            <div className="flex gap-2">
              <a href={perfil.cv} download className="boton bg-cobalto !px-4 !py-2 text-sm text-white hover:bg-cobalto-oscuro">
                Descargar PDF
              </a>
              <button
                type="button"
                onClick={() => ventana.current?.close()}
                className="boton cursor-pointer border border-linea !px-4 !py-2 text-sm hover:border-tinta"
              >
                Cerrar
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-auto bg-papel p-3 sm:p-6">
            {/* La imagen solo se carga cuando alguien abre el CV. */}
            {abierto && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={perfil.cvVista} alt={`Vista previa del CV de ${perfil.nombre}. Descarga el PDF para leerlo como texto.`} className="mx-auto w-full max-w-3xl bg-white shadow-md" />
            )}
            <p className="mt-4 text-center text-sm">
              <a href={perfil.cv} target="_blank" rel="noopener noreferrer" className="font-semibold text-cobalto underline underline-offset-4">
                Abrir el PDF en otra pestaña
              </a>
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
