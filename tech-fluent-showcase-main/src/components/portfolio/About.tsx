import { Headphones, BarChart3, Code2, Workflow, Database, Server } from "lucide-react";
import { Reveal } from "./Reveal";

const cards = [
  { icon: Headphones, title: "Suporte Técnico", desc: "Atendimento ao usuário, suporte remoto e resolução de problemas em ambientes corporativos." },
  { icon: Server, title: "Infraestrutura & Redes", desc: "Manutenção de sistemas, ambiente Windows e apoio à operação de TI." },
  { icon: BarChart3, title: "Power BI", desc: "Criação de relatórios, indicadores e dashboards para apoiar decisões." },
  { icon: Code2, title: "Python", desc: "Manipulação de dados, scripts e projetos voltados à automação." },
  { icon: Workflow, title: "Automação de Processos", desc: "Otimização de rotinas e melhoria operacional através da tecnologia." },
  { icon: Database, title: "Data Science ", desc: "Analise de grandes volumes de dados, identificação de padrões, gerar insights e apoiar tomadas de decisão estratégicas" },
];

const traits = [
  "Perfil analítico",
  "Boa comunicação",
  "Organização",
  "Proatividade",
  "Trabalho em equipe",
  "Aprendizado contínuo",
];

export function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-32 px-4">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs neon-text tracking-widest uppercase mb-3">
            // 01 — Sobre mim
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gradient max-w-3xl">
            Tecnologia, dados e suporte a serviço do negócio.
          </h2>
        </Reveal>

        <div className="mt-8 grid lg:grid-cols-5 gap-8">
          <Reveal delay={100} className="lg:col-span-3">
            <div className="space-y-5 text-base sm:text-lg text-muted-foreground leading-relaxed">
              <p>
                Profissional de <span className="text-foreground">Tecnologia da Informação</span> com
                experiência em suporte técnico, atendimento ao usuário, manutenção de sistemas e
                resolução de problemas em ambientes corporativos. Tenho perfil analítico, boa
                comunicação e facilidade para atuar em situações que exigem organização, agilidade
                e foco na solução de demandas técnicas.
              </p>
              <p>
                Tenho interesse em <span className="text-foreground">Ciência de dados e automação de processos</span>,
                buscando sempre aplicar a tecnologia como ferramenta para otimização de rotinas e melhoria
                operacional. Experiência com ferramentas de suporte, ambiente Windows, Office, atendimento remoto e suporte a usuários.
              </p>
              <p>
                Comprometido com aprendizado contínuo, adaptação a novos desafios e evolução
                profissional, valorizando trabalho em equipe, proatividade e melhoria constante
                nos processos e resultados.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {traits.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1.5 rounded-full glass neon-border text-foreground/90"
                >
                  {t}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200} className="lg:col-span-2">
            <div className="glass rounded-2xl p-6 h-full">
              <p className="font-mono text-xs neon-text tracking-widest uppercase mb-4">
                // quick.facts
              </p>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between gap-4 pb-3 border-b border-white/5">
                  <span className="text-muted-foreground">Área</span>
                  <span className="text-foreground text-right">TI · Suporte · Sistemas </span>
                </li>
                <li className="flex justify-between gap-4 pb-3 border-b border-white/5">
                  <span className="text-muted-foreground">Foco</span>
                  <span className="text-foreground text-right">Data Science & BI</span>
                </li>
                <li className="flex justify-between gap-4 pb-3 border-b border-white/5">
                  <span className="text-muted-foreground">Stack</span>
                  <span className="text-foreground text-right">Python · Power BI · SQL</span>
                </li>
                <li className="flex justify-between gap-4 pb-3 border-b border-white/5">
                  <span className="text-muted-foreground">Ambiente</span>
                  <span className="text-foreground text-right">Windows · Google Workspace</span>
                </li>
                <li className="flex justify-between gap-4">
                  <span className="text-muted-foreground">Status</span>
                  <span className="flex items-center gap-2 text-foreground">
                    <span className="size-2 rounded-full neon-dot" />
                    Em evolução contínua
                  </span>
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <div className="group glass rounded-2xl p-6 h-full hover:bg-white/[0.06] hover:-translate-y-1 hover:neon-border transition-all duration-300">
                <div className="inline-flex items-center justify-center size-10 rounded-lg bg-white/5 border border-white/10 mb-4 group-hover:neon-text group-hover:border-[oklch(0.7_0.2_250/0.4)] transition-colors">
                  <c.icon size={18} />
                </div>
                <h3 className="font-semibold text-foreground">{c.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
