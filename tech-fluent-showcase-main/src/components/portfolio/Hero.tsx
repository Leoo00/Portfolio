import { Github, Linkedin, Download, ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 pb-16 px-4"
    >
      <div className="absolute inset-0 grid-bg pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[80vw] h-[40vh] rounded-full bg-white/[0.03] blur-3xl pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl text-center animate-float-in">
        <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-8 text-xs font-mono text-muted-foreground">
          <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Disponível para novas oportunidades
        </div>

        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-gradient leading-[1.05]">
          Leonardo Rocha Vieira
        </h1>

        <p className="mt-6 font-mono text-sm sm:text-base text-muted-foreground">
          Analista de Suporte Jr <span className="text-foreground/40">|</span> Data Science{" "}
          <span className="text-foreground/40">|</span> Python{" "}
          <span className="text-foreground/40">|</span> Power BI
        </p>

        <p className="mt-8 max-w-2xl mx-auto text-base sm:text-lg text-muted-foreground leading-relaxed">
          Profissional de TI baseado em São Paulo, com atuação em suporte técnico, manutenção de
          hardware, redes e Google Workspace. Em paralelo, evoluo na área de dados com Python,
          Power BI e automação — transformando rotinas em decisões orientadas por dados.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://www.linkedin.com/in/leonardo-rocha-vieira-048118226/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <Linkedin size={16} /> LinkedIn
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium hover:bg-white/10 transition-colors"
          >
            <Github size={16} /> GitHub
          </a>
          <a
            href="#"
            className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-medium hover:bg-white/10 transition-colors"
          >
            <Download size={16} /> Currículo
          </a>
        </div>

        <a
          href="#sobre"
          className="mt-16 inline-flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="text-xs font-mono">scroll</span>
          <ArrowDown size={16} className="animate-bounce" />
        </a>
      </div>
    </section>
  );
}
