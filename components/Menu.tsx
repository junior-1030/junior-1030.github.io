"use client";

import { useEffect, useState } from "react";
import { perfil } from "@/data/perfil";

const enlaces = [
  { id: "proyectos", texto: "Proyectos" },
  { id: "habilidades", texto: "Habilidades" },
  { id: "sobre-mi", texto: "Sobre mí" },
  { id: "contacto", texto: "Contacto" },
];

export default function Menu() {
  const [activo, setActivo] = useState("");

  // Subraya en el menú la sección que está a la mitad de la pantalla.
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActivo(e.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    ["inicio", ...enlaces.map((e) => e.id)].forEach((id) => {
      const seccion = document.getElementById(id);
      if (seccion) observador.observe(seccion);
    });
    return () => observador.disconnect();
  }, []);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-linea bg-blanco">
      <div className="mx-auto flex max-w-6xl flex-wrap items-stretch justify-between gap-x-6 px-6">
        <a href="#inicio" className="titulo self-center py-3 text-base">
          {perfil.nombre}
        </a>
        <ul className="order-last flex w-full justify-between text-sm font-semibold text-gris md:order-none md:ml-auto md:w-auto md:gap-7">
          {enlaces.map((e) => (
            <li key={e.id} className="flex">
              <a
                href={`#${e.id}`}
                aria-current={activo === e.id ? "true" : undefined}
                className="flex items-center border-b-3 border-transparent py-2.5 transition-colors hover:text-tinta aria-[current]:border-cobalto aria-[current]:text-tinta"
              >
                {e.texto}
              </a>
            </li>
          ))}
        </ul>
        <a href={perfil.cv} download className="boton self-center bg-tinta !px-4 !py-2 text-sm text-white hover:bg-cobalto">
          Descargar CV
        </a>
      </div>
    </nav>
  );
}
