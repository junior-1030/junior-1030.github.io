import fs from "node:fs";
import path from "node:path";
import Galeria from "@/components/Galeria";
import { reposPublicos, type Proyecto } from "@/data/perfil";

// Lee las imágenes de public/proyectos/<id>/ y las ordena según los pies de foto de data/perfil.ts.
function leerCapturas(p: Proyecto) {
  const carpeta = path.join(process.cwd(), "public", "proyectos", p.id);
  if (!fs.existsSync(carpeta)) return [];
  const orden = Object.keys(p.capturas);
  const posicion = (archivo: string) => (orden.includes(archivo) ? orden.indexOf(archivo) : orden.length);
  return fs
    .readdirSync(carpeta)
    .filter((archivo) => /\.(png|jpe?g|webp|gif)$/i.test(archivo))
    .sort((a, b) => posicion(a) - posicion(b) || a.localeCompare(b, "es", { numeric: true }))
    .map((archivo) => ({
      url: `/proyectos/${p.id}/${encodeURIComponent(archivo)}`,
      // Sin pie de foto se usa el nombre del archivo.
      texto: p.capturas[archivo] ?? archivo.replace(/\.[^.]+$/, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " "),
    }));
}

const subtitulo = "titulo text-xl";

export default function ProyectoCard({ p }: { p: Proyecto }) {
  const capturas = leerCapturas(p);

  return (
    <article id={p.id} style={{ "--lugar": p.color } as React.CSSProperties} className="even:bg-blanco">
      {/* Franja con el color y el lugar del proyecto. */}
      <header className="sobre-color bg-(--lugar) text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-end justify-between gap-x-8 gap-y-3 px-6 py-9">
          <div>
            <p className="font-semibold text-white/85">{p.lugar}</p>
            <h2 className="titulo mt-1 text-3xl sm:text-5xl">{p.nombre}</h2>
            <p className="mt-2 text-lg text-white/90">{p.subtitulo}</p>
          </div>
          <p className="text-sm leading-relaxed text-white/90 tabular-nums sm:text-right">
            <span className="block font-bold">{p.contexto}</span>
            {p.periodo}
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-12">
        {capturas.length > 0 && <Galeria proyecto={p.nombre} formato={p.formato} capturas={capturas} />}

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h3 className={subtitulo}>Qué es</h3>
            <p className="mt-4 text-lg leading-relaxed">{p.queEs}</p>
          </div>
          <div>
            <h3 className={subtitulo}>Cómo se hizo</h3>
            <ul className="mt-4 space-y-4 leading-relaxed text-gris">
              {p.comoSeHizo.map((t) => (
                <li key={t} className="border-l-3 border-(--lugar) pl-4">{t}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-linea pt-6">
          <p className="max-w-3xl leading-relaxed">
            <span className="font-bold">Tecnologías: </span>
            <span className="text-gris">{p.stack.join(", ")}.</span>
          </p>
          {reposPublicos && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="boton bg-tinta !px-5 !py-2 text-sm text-white hover:bg-cobalto">
              Ver código
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
