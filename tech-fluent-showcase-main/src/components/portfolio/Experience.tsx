import {
  GraduationCap,
  Headphones,
  MessageSquare,
  ListChecks,
  Wrench,
  Server,
  Network,
  Building2,
  Monitor,
  HeartPulse,
  Database,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Reveal } from "./Reveal";

type Step = {
  phase: string;
  role: string;
  company: string;
  period: string;
  location: string;
  icon: LucideIcon;
  items: string[];
  skills: { label: string; icon: LucideIcon }[];
};

const timeline: Step[] = [
  {
    phase: "Atual",
    role: "Auxiliar de Suporte ERP",
    company: "Vestcasa · Tempo integral",
    period: "dez de 2025 — o momento · 6 meses",
    location: "São Paulo, Brasil · No local",
    icon: Database,
    items: [
      "Suporte aos usuários do sistema ERP, auxiliando na resolução de problemas técnicos e no entendimento das funcionalidades.",
      "Treinamentos para capacitar os usuários no uso eficiente do sistema ERP.",
      "Monitoramento dos sistemas utilizados pela empresa, garantindo estabilidade, desempenho e correto funcionamento.",
      "Identificação, análise e solução de incidentes e falhas de forma proativa.",
      "Atendimento e gestão de solicitações dos usuários, com foco em agilidade e qualidade do atendimento.",
    ],
    skills: [
      { label: "Suporte ERP", icon: Database },
      { label: "Treinamento", icon: ListChecks },
      { label: "Resolução de Problemas", icon: Wrench },
    ],
  },
  {
    phase: "Saúde & TI",
    role: "Analista de Suporte de TI",
    company: "Hospital São Luiz · Rede D'Or São Luiz · Tempo integral",
    period: "mai de 2025 — dez de 2025 · 8 meses",
    location: "São Paulo, Brasil · No local",
    icon: HeartPulse,
    items: [
      "Atendimento e suporte técnico a usuários, com soluções eficientes para problemas de sistemas, infraestrutura de TI e equipamentos.",
      "Abertura e resolução de chamados.",
      "Auxílio na administração de redes e recursos tecnológicos da empresa.",
      "Foco em garantir a continuidade e o bom funcionamento dos serviços de TI, com agilidade e comprometimento.",
    ],
    skills: [
      { label: "Suporte Técnico", icon: Headphones },
      { label: "Infraestrutura", icon: Server },
      { label: "Redes", icon: Network },
    ],
  },
  {
    phase: "Educação & TI",
    role: "Analista de Suporte de TI",
    company: "Colégio Rainha da Paz · Tempo integral",
    period: "ago de 2024 — jan de 2025 · 6 meses",
    location: "São Paulo, Brasil · No local",
    icon: Building2,
    items: [
      "Suporte técnico para resolução de questões relacionadas a hardware, software e redes.",
      "Assessoria aos usuários em relação a dúvidas e dificuldades tecnológicas.",
      "Implementação e configuração de novos sistemas e softwares, garantindo eficiência e integridade da infraestrutura de TI.",
    ],
    skills: [
      { label: "Hardware", icon: Monitor },
      { label: "Software", icon: Wrench },
      { label: "Redes", icon: Network },
    ],
  },
  {
    phase: "Primeira experiência em TI",
    role: "Estagiário de TI",
    company: "Colégio Rainha da Paz · Estágio",
    period: "abr de 2023 — ago de 2024 · 1 ano 5 meses",
    location: "São Paulo, Brasil · No local",
    icon: Monitor,
    items: [
      "Controle via planilha do Google dos Chromebooks.",
      "Google Workspace e ferramentas Google Docs e Planilhas.",
      "Criação de procedimentos dos chamados atendidos.",
      "Reset de senhas no Google Admin.",
    ],
    skills: [
      { label: "Google Workspace", icon: Server },
      { label: "Documentação", icon: ListChecks },
      { label: "Suporte ao Usuário", icon: Headphones },
    ],
  },
  {
    phase: "Início de carreira",
    role: "Jovem Aprendiz",
    company: "Potenza Engenharia e Construção Ltda · Aprendiz",
    period: "set de 2020 — jul de 2022 · 1 ano 11 meses",
    location: "São Paulo, Brasil · Remoto",
    icon: GraduationCap,
    items: [
      "Atuação como Jovem Aprendiz em rotinas administrativas da empresa.",
      "Experiência com atividades de escrita, organização de informações e apresentações remotas.",
      "Participação em cursos profissionalizantes, desenvolvendo habilidades de comunicação, organização e trabalho em equipe.",
    ],
    skills: [
      { label: "Comunicação", icon: MessageSquare },
      { label: "Organização", icon: ListChecks },
    ],
  },
];

export function Experience() {
  return (
    <section id="experiencia" className="relative py-24 sm:py-32 px-4">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs neon-text tracking-widest uppercase mb-3">
            // 04 — Trajetória profissional
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gradient">
            Do primeiro emprego ao suporte técnico e à evolução em dados.
          </h2>
          <p className="mt-5 max-w-2xl text-muted-foreground leading-relaxed">
            Uma trajetória construída em etapas — passando por administração, educação,
            saúde e ERP, sempre com foco em tecnologia, suporte e qualidade no atendimento.
          </p>
        </Reveal>

        <div className="mt-16 relative">
          {/* Neon timeline line */}
          <div className="absolute left-4 sm:left-6 top-2 bottom-2 w-px neon-line" />

          {timeline.map((t, i) => (
            <Reveal key={`${t.role}-${t.company}`} delay={i * 120}>
              <div className="relative pl-14 sm:pl-20 pb-14 last:pb-0">
                {/* Glowing dot */}
                <div className="absolute left-0 sm:left-2 top-2 size-8 sm:size-9 rounded-full glass flex items-center justify-center">
                  <span className="size-2.5 rounded-full neon-dot" />
                </div>

                <div className="group glass rounded-2xl p-6 sm:p-8 hover:-translate-y-1 hover:neon-border transition-all duration-300">
                  <div className="flex items-start justify-between gap-4 flex-wrap">
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] neon-text tracking-widest uppercase">
                        {`0${i + 1} — ${t.phase}`}
                      </p>
                      <h3 className="mt-2 text-xl sm:text-2xl font-semibold text-foreground">
                        {t.role}
                      </h3>
                      <p className="mt-1 text-sm text-foreground/80">{t.company}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{t.period}</p>
                      <p className="text-xs text-muted-foreground">{t.location}</p>
                    </div>
                    <div className="inline-flex items-center justify-center size-11 rounded-xl bg-white/5 border border-white/10 group-hover:border-[oklch(0.7_0.2_250/0.5)] transition-colors">
                      <t.icon size={20} className="text-foreground" />
                    </div>
                  </div>

                  <ul className="mt-6 space-y-2.5">
                    {t.items.map((it) => (
                      <li key={it} className="text-sm text-muted-foreground flex gap-3">
                        <span className="mt-2 size-1 rounded-full bg-foreground/40 shrink-0" />
                        <span className="leading-relaxed">{it}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-5 border-t border-white/5">
                    <p className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase mb-3">
                      Habilidades
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {t.skills.map((s) => (
                        <span
                          key={s.label}
                          className="inline-flex items-center gap-1.5 font-mono text-xs px-3 py-1.5 rounded-full glass neon-border text-foreground/90"
                        >
                          <s.icon size={12} className="neon-text" />
                          {s.label}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
