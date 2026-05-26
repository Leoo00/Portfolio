import { useState } from "react";
import { Mail, Linkedin, Github, Send } from "lucide-react";
import { Reveal } from "./Reveal";
import { toast } from "sonner";
import { z } from "zod";

const schema = z.object({
  name: z.string().trim().min(1, "Informe seu nome").max(100),
  email: z.string().trim().email("E-mail inválido").max(255),
  message: z.string().trim().min(1, "Escreva uma mensagem").max(1000),
});

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [submitting, setSubmitting] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0].message);
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      toast.success("Mensagem enviada! Em breve retorno o contato.");
      setForm({ name: "", email: "", message: "" });
      setSubmitting(false);
    }, 700);
  };

  return (
    <section id="contato" className="relative py-24 sm:py-32 px-4">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <p className="font-mono text-xs text-muted-foreground tracking-widest uppercase mb-3">
            // 05 — Contato
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-gradient max-w-3xl">
            Vamos conversar?
          </h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">
            Aberto para vagas, freelas e parcerias em dados, automação e suporte técnico.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-5 gap-5">
          <Reveal className="md:col-span-2">
            <div className="glass rounded-2xl p-6 h-full flex flex-col gap-4">
              <a
                href="mailto:Leonardo_rochavieira@hotmail.com"
                className="group flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="size-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Mail size={16} />
                </span>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider">E-mail</p>
                  <p className="text-foreground">Leonardo_rochavieira@hotmail.com</p>
                </div>
              </a>
              <a
                href="https://www.linkedin.com/in/leonardo-rocha-vieira-048118226/"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="size-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Linkedin size={16} />
                </span>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider">LinkedIn</p>
                  <p className="text-foreground">/in/leonardo-rocha-vieira-048118226</p>
                </div>
              </a>
              <a
                href="https://github.com/Leoo00"
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                <span className="size-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                  <Github size={16} />
                </span>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider">GitHub</p>
                  <p className="text-foreground">/Leoo00</p>
                </div>
              </a>
            </div>
          </Reveal>

          <Reveal delay={100} className="md:col-span-3">
            <form onSubmit={onSubmit} className="glass rounded-2xl p-6 space-y-4">
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Nome
                </label>
                <input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  maxLength={100}
                  className="mt-2 w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="Seu nome"
                />
              </div>
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  E-mail
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  maxLength={255}
                  className="mt-2 w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-white/30 transition-colors"
                  placeholder="voce@email.com"
                />
              </div>
              <div>
                <label className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  Mensagem
                </label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  maxLength={1000}
                  rows={5}
                  className="mt-2 w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-foreground focus:outline-none focus:border-white/30 transition-colors resize-none"
                  placeholder="Conte sobre o projeto, vaga ou oportunidade..."
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-2.5 text-sm font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                <Send size={14} /> {submitting ? "Enviando..." : "Enviar mensagem"}
              </button>
            </form>
          </Reveal>
        </div>

        <footer className="mt-20 pt-8 border-t border-white/5 text-center">
          <p className="font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} — Construído com código, café e atenção aos detalhes.
          </p>
        </footer>
      </div>
    </section>
  );
}
