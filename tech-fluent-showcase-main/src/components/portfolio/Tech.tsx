import { Reveal } from "./Reveal";

const techs = [
  { name: "Python", level: 43 },
  { name: "Power BI", level: 45 },
  { name: "SQL", level: 40 },
  { name: "Excel", level: 45 },
  { name: "HTML / CSS", level: 30 },
];

export function Tech() {
  return (
    <section id="tecnologias" className="relative py-24 sm:py-32 px-4">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-3">
            // 02 — Tecnologias
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gradient max-w-3xl">
            Stack técnica e nível de conhecimento.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-4">
          {techs.map((t, i) => (
            <Reveal key={t.name} delay={i * 50}>
              <div className="glass rounded-xl p-5 hover:bg-white/[0.06] transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono text-sm text-foreground">{t.name}</span>
                  <span className="font-mono text-xs text-muted-foreground">{t.level}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-foreground/80 to-foreground/40 transition-all duration-1000"
                    style={{ width: `${t.level}%` }}
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
