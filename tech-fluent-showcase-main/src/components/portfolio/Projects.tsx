import { Github, ExternalLink, Terminal } from "lucide-react";
import { Reveal } from "./Reveal";
import calculadoraPython from "@/assets/calculadora-python.png";

const projects = [
  {
    title: "Calculadora em Python",
    desc: "Projeto desenvolvido em Python para prática de lógica de programação, modularização, loops, funções e tratamento de entrada de dados.",
    tags: ["Python", "Lógica", "CLI"],
    image: calculadoraPython,
    github: "https://github.com",
    demo: "#",
  },
];

export function Projects() {
  return (
    <section id="projetos" className="relative py-24 sm:py-32 px-4">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-3">
            // 03 — Projetos
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gradient max-w-3xl">
            Trabalhos selecionados.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className="group glass rounded-2xl p-6 h-full flex flex-col hover:bg-white/[0.06] hover:-translate-y-1 transition-all duration-300">
                <div className="aspect-video rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/5 mb-5 overflow-hidden">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={`Capa do projeto ${p.title}`}
                      loading="lazy"
                      className="w-full h-full object-contain bg-black/40 transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center grid-bg">
                      <Terminal size={32} className="text-muted-foreground" />
                    </div>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed flex-1">
                  {p.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="font-mono text-[10px] uppercase tracking-wider rounded-full border border-white/10 px-2.5 py-1 text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex gap-2">
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg glass px-3 py-2 text-xs font-medium hover:bg-white/10 transition-colors"
                  >
                    <Github size={14} /> GitHub
                  </a>
                  <a
                    href={p.demo}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-foreground text-background px-3 py-2 text-xs font-medium hover:opacity-90 transition-opacity"
                  >
                    <ExternalLink size={14} /> Ver Projeto
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
