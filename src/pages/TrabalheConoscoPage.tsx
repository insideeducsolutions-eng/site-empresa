import { useState } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Sparkles, ArrowRight, Zap, Users, Code, Heart, CheckCircle, Upload, Github, Linkedin, Terminal, Briefcase } from "lucide-react";

const perks = [
  { icon: Zap, text: "Projetos inovadores" },
  { icon: Users, text: "Equipe colaborativa" },
  { icon: Code, text: "Tecnologia de ponta" },
  { icon: Heart, text: "Impacto social real" },
];

const schema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  telefone: z.string().trim().min(1, "Telefone é obrigatório").max(20),
  cargo: z.string().trim().min(1, "Cargo pretendido é obrigatório").max(100),
  linkedin: z.string().trim().max(255).optional().or(z.literal("")),
  github: z.string().trim().max(255).optional().or(z.literal("")),
  sobreVoce: z.string().trim().min(10, "Conte um pouco mais sobre você (mín. 10 caracteres)").max(2000),
  porqueInside: z.string().trim().min(10, "Explique por que quer trabalhar conosco (mín. 10 caracteres)").max(2000),
});

type FormData = z.infer<typeof schema>;

const emptyForm: FormData = {
  nome: "", email: "", telefone: "", cargo: "", linkedin: "", github: "", sobreVoce: "", porqueInside: "",
};

export default function TrabalheConoscoPage() {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = schema.safeParse(form);
    if (!result.success) {
      const fieldErrors: typeof errors = {};
      result.error.issues.forEach(issue => {
        const key = issue.path[0] as keyof FormData;
        fieldErrors[key] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    if (!fileName) {
      setErrors(prev => ({ ...prev }));
    }
    setErrors({});
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm(emptyForm);
      setFileName(null);
    }, 4000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const set = (key: keyof FormData, value: string) => setForm(prev => ({ ...prev, [key]: value }));

  const inputCls = (key: keyof FormData) =>
    `w-full px-5 py-4 rounded-xl bg-muted/50 border-2 transition-all duration-300 text-foreground placeholder:text-muted-foreground/60 focus:outline-none font-mono text-sm ${
      errors[key]
        ? "border-destructive focus:border-destructive"
        : focusedField === key
        ? "border-primary/50 box-glow"
        : "border-border/50 hover:border-border"
    }`;

  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-3xl mx-auto w-full">
          <AnimatedSection>
            <div className="text-center mb-12">
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="inline-block mb-6"
              >
                <Sparkles className="w-14 h-14 text-primary" />
              </motion.div>
              <span className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 font-mono">// CARREIRAS</span>
              <h1 className="text-3xl sm:text-5xl font-heading font-bold mb-4">
                Trabalhe <span className="text-primary text-glow">Conosco</span>
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-xl mx-auto">
                Estamos sempre buscando pessoas apaixonadas por educação e tecnologia.
                Junte-se ao time que está transformando o futuro do aprendizado.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mt-8">
                {perks.map((perk, i) => {
                  const Icon = perk.icon;
                  return (
                    <motion.div
                      key={perk.text}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-sm font-mono"
                    >
                      <Icon className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{perk.text}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="gradient-card rounded-2xl p-16 text-center box-glow border border-primary/30"
              >
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.2 }}>
                  <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
                </motion.div>
                <h3 className="text-2xl font-heading font-bold mb-2">Candidatura enviada!</h3>
                <p className="text-muted-foreground">Analisaremos seu perfil e entraremos em contato.</p>
                <div className="mt-4 text-[10px] font-mono text-primary/40">STATUS: APPLICATION_SENT_OK</div>
              </motion.div>
            ) : (
              <div className="relative">
                {/* Terminal header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-muted/20 rounded-t-2xl border border-b-0 border-border/50">
                  <Terminal className="w-4 h-4 text-primary" />
                  <span className="text-xs font-mono text-muted-foreground">carreiras@insideeduc.solutions ~ $</span>
                  <div className="flex gap-1.5 ml-auto">
                    <div className="w-3 h-3 rounded-full bg-destructive/40" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/40" />
                    <div className="w-3 h-3 rounded-full bg-primary/40" />
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="gradient-card rounded-b-2xl rounded-t-none p-8 sm:p-10 space-y-5 border border-border/50 border-t-0">
                  {/* Row: Nome + Email */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">NOME COMPLETO *</label>
                      <input type="text" placeholder="Seu nome" value={form.nome} onChange={e => set("nome", e.target.value)} onFocus={() => setFocusedField("nome")} onBlur={() => setFocusedField(null)} className={inputCls("nome")} />
                      {errors.nome && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.nome}</p>}
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">EMAIL *</label>
                      <input type="email" placeholder="seu@email.com" value={form.email} onChange={e => set("email", e.target.value)} onFocus={() => setFocusedField("email")} onBlur={() => setFocusedField(null)} className={inputCls("email")} />
                      {errors.email && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.email}</p>}
                    </div>
                  </div>

                  {/* Row: Telefone + Cargo */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">TELEFONE *</label>
                      <input type="tel" placeholder="(00) 00000-0000" value={form.telefone} onChange={e => set("telefone", e.target.value)} onFocus={() => setFocusedField("telefone")} onBlur={() => setFocusedField(null)} className={inputCls("telefone")} />
                      {errors.telefone && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.telefone}</p>}
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                        <Briefcase className="w-3 h-3" /> CARGO PRETENDIDO *
                      </label>
                      <input type="text" placeholder="Ex: Desenvolvedor Front-end" value={form.cargo} onChange={e => set("cargo", e.target.value)} onFocus={() => setFocusedField("cargo")} onBlur={() => setFocusedField(null)} className={inputCls("cargo")} />
                      {errors.cargo && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.cargo}</p>}
                    </div>
                  </div>

                  {/* Row: LinkedIn + GitHub */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                        <Linkedin className="w-3 h-3" /> LINKEDIN
                      </label>
                      <input type="url" placeholder="https://linkedin.com/in/seu-perfil" value={form.linkedin} onChange={e => set("linkedin", e.target.value)} onFocus={() => setFocusedField("linkedin")} onBlur={() => setFocusedField(null)} className={inputCls("linkedin")} />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                        <Github className="w-3 h-3" /> GITHUB
                      </label>
                      <input type="url" placeholder="https://github.com/seu-usuario" value={form.github} onChange={e => set("github", e.target.value)} onFocus={() => setFocusedField("github")} onBlur={() => setFocusedField(null)} className={inputCls("github")} />
                    </div>
                  </div>

                  {/* Currículo upload */}
                  <div>
                    <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                      <Upload className="w-3 h-3" /> CURRÍCULO (PDF)
                    </label>
                    <label className={`flex items-center justify-center gap-3 w-full px-5 py-6 rounded-xl border-2 border-dashed cursor-pointer transition-all duration-300 ${
                      fileName ? "border-primary/50 bg-primary/5" : "border-border/50 hover:border-primary/30 bg-muted/30"
                    }`}>
                      <input type="file" accept=".pdf,.doc,.docx" className="hidden" onChange={handleFileChange} />
                      <Upload className="w-5 h-5 text-primary/60" />
                      <span className="text-sm font-mono text-muted-foreground">
                        {fileName || "Clique para anexar seu currículo"}
                      </span>
                    </label>
                  </div>

                  {/* Sobre você */}
                  <div>
                    <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">SOBRE VOCÊ *</label>
                    <textarea rows={4} placeholder="Conte um pouco sobre sua experiência e habilidades..." value={form.sobreVoce} onChange={e => set("sobreVoce", e.target.value)} onFocus={() => setFocusedField("sobreVoce")} onBlur={() => setFocusedField(null)} className={`${inputCls("sobreVoce")} resize-none`} />
                    {errors.sobreVoce && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.sobreVoce}</p>}
                  </div>

                  {/* Por que a Inside */}
                  <div>
                    <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">POR QUE A INSIDE EDUC? *</label>
                    <textarea rows={3} placeholder="O que te motiva a fazer parte do nosso time?" value={form.porqueInside} onChange={e => set("porqueInside", e.target.value)} onFocus={() => setFocusedField("porqueInside")} onBlur={() => setFocusedField(null)} className={`${inputCls("porqueInside")} resize-none`} />
                    {errors.porqueInside && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.porqueInside}</p>}
                  </div>

                  <button
                    type="submit"
                    className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl gradient-green font-bold text-foreground transition-all duration-300 hover:scale-[1.02] box-glow hover:box-glow-strong overflow-hidden"
                  >
                    <span className="relative z-10 flex items-center gap-2 font-mono">
                      <Sparkles className="w-4 h-4" />
                      ENVIAR_CANDIDATURA
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                  </button>
                </form>
              </div>
            )}
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
}
