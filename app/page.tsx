import { perfil, proyectos, experimentos, habilidades, sobreMi, formacion } from "@/data/perfil";
import ProyectoCard from "@/components/ProyectoCard";
import Menu from "@/components/Menu";

const tituloSeccion = "titulo text-4xl sm:text-5xl";
const contenedor = "mx-auto max-w-6xl px-6";

export default function Home() {
  const todos = [...proyectos, ...experimentos];
  const [primerNombre, ...apellidos] = perfil.nombre.split(" ");
  const contacto = [
    { tipo: "Teléfono", texto: perfil.telefono, url: `tel:+52${perfil.telefono.replace(/\s/g, "")}`, externo: false },
    { tipo: "LinkedIn", texto: perfil.nombre, url: perfil.linkedin, externo: true },
    { tipo: "GitHub", texto: "junior-1030", url: perfil.github, externo: true },
  ];

  return (
    <>
      <Menu />

      <main>
        {/* INICIO */}
        <section id="inicio" className="sobre-color overflow-hidden bg-cobalto pt-28 text-white md:pt-16">
          <div className={`${contenedor} grid items-end gap-x-8 lg:grid-cols-[1.25fr_1fr]`}>
            <div className="self-center py-12 lg:py-16">
              <h1 className="titulo text-[clamp(2.75rem,7vw,5rem)] leading-[0.98]">
                {primerNombre}
                <br />
                {apellidos.join(" ")}
              </h1>
              <p className="titulo mt-7 max-w-xl text-2xl !font-semibold text-lima sm:text-3xl">
                Software para el trabajo de cada día
              </p>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/90">{perfil.intro}</p>
              <p className="mt-4 text-white/90">
                {perfil.rol}: {perfil.stackPrincipal.join(", ")}.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#proyectos" className="boton bg-lima text-tinta hover:bg-white">
                  Ver proyectos
                </a>
                <a href="#contacto" className="boton border-2 border-white/60 hover:border-white hover:bg-white/10">
                  Contactarme
                </a>
              </div>
            </div>
            {/* La foto va directo sobre el color, apoyada en el borde inferior. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={perfil.foto} alt={`Foto de ${perfil.nombre}`} width={500} height={500} className="mx-auto block h-auto w-full max-w-[31rem] self-end" />
          </div>
          <div className="bg-tinta">
            <p className={`${contenedor} flex flex-wrap justify-between gap-x-8 gap-y-1 py-4 text-sm`}>
              <span className="font-bold text-lima">{perfil.disponibilidad}</span>
              <span className="text-white/80">{perfil.ubicacion}</span>
            </p>
          </div>
        </section>

        {/* ÍNDICE DE LUGARES */}
        <section aria-label="Índice de proyectos por lugar" className="border-b border-linea bg-blanco">
          <ul className={`${contenedor} grid gap-2 py-6 sm:grid-cols-5`}>
            {todos.map((p) => (
              <li key={p.id}>
                <a
                  href={`#${p.id}`}
                  style={{ borderColor: p.color }}
                  className="group block h-full border-l-4 py-3 pr-3 pl-4 transition-colors hover:bg-papel sm:border-t-4 sm:border-l-0 sm:px-3"
                >
                  <span className="titulo block text-base">{p.lugar}</span>
                  <span className="mt-1 block text-sm text-gris group-hover:text-tinta">{p.nombre}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* PROYECTOS */}
        <div id="proyectos">
          {todos.map((p) => (
            <ProyectoCard key={p.id} p={p} />
          ))}
        </div>

        {/* HABILIDADES */}
        <section id="habilidades" className={`${contenedor} py-20`}>
          <h2 className={tituloSeccion}>Con qué trabajo</h2>
          <dl className="mt-10 border-t-2 border-tinta">
            {habilidades.map((h) => (
              <div key={h.grupo} className="grid gap-1 border-b border-linea py-5 md:grid-cols-[18rem_1fr] md:items-baseline">
                <dt className="titulo text-lg">{h.grupo}</dt>
                <dd className="text-lg leading-relaxed text-gris">{h.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* SOBRE MÍ */}
        <section id="sobre-mi" className="border-t border-linea bg-blanco py-20">
          <div className={`${contenedor} grid gap-10 lg:grid-cols-[1fr_1.7fr]`}>
            <div>
              <h2 className={tituloSeccion}>Cómo trabajo</h2>
              <p className="mt-5 max-w-sm leading-relaxed text-gris">{formacion}</p>
            </div>
            <div className="space-y-6">
              {sobreMi.map((t) => (
                <p key={t} className="max-w-2xl text-xl leading-relaxed">{t}</p>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACTO */}
        <section id="contacto" className="sobre-color bg-cobalto py-24 text-white">
          <div className={contenedor}>
            <h2 className={`${tituloSeccion} max-w-3xl`}>¿Buscas residente para enero 2027?</h2>
            <p className="mt-5 max-w-xl text-lg text-white/90">Escríbeme y te muestro cualquiera de estos proyectos funcionando.</p>
            <a href={`mailto:${perfil.correo}`} className="titulo mt-10 inline-block max-w-full text-[clamp(1.1rem,3.4vw,2.35rem)] break-all text-lima underline decoration-2 underline-offset-8 hover:text-white">
              {perfil.correo}
            </a>
            <ul className="mt-12 flex flex-wrap gap-x-14 gap-y-6 border-t border-white/30 pt-8">
              {contacto.map((c) => (
                <li key={c.tipo}>
                  <span className="block text-sm text-white/75">{c.tipo}</span>
                  <a
                    href={c.url}
                    {...(c.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="mt-1 block text-lg font-semibold underline decoration-white/40 underline-offset-4 hover:decoration-white"
                  >
                    {c.texto}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-tinta py-7 text-sm text-white/75">
        <p className={contenedor}>© 2026 {perfil.nombre}. No se autoriza reutilizar las capturas ni el diseño de los sistemas mostrados.</p>
      </footer>
    </>
  );
}
