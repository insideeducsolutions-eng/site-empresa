import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import emailjs from '@emailjs/browser';
import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { ArrowRight, Zap, Users, Code, Heart, CheckCircle, Link2, Github, Linkedin, Briefcase, Loader2 } from "lucide-react";

const perks = [
  { icon: Zap, text: "Inteligência Artificial e Educação" },
  { icon: Users, text: "Plataformas e Softwares" },
  { icon: Code, text: "Tecnologia & Inovação" },
  { icon: Heart, text: "Impacto Social Real" },
];

const schema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  telefone: z.string().trim().length(16, "O telefone deve estar completo"),
  cargo: z.string().trim().min(1, "Cargo pretendido é obrigatório").max(100),
  linkedin: z.string().trim().max(255).optional().or(z.literal("")),
  github: z.string().trim().max(255).optional().or(z.literal("")),
  linkCurriculo: z.string().trim().url("Insira um link válido").max(500),
  sobreVoce: z.string().trim().min(10, "Conte um pouco mais sobre você (mín. 10 caracteres)").max(2000),
  porqueInside: z.string().trim().min(10, "Explique por que quer trabalhar conosco (mín. 10 caracteres)").max(2000),
});

type FormData = z.infer<typeof schema>;

const emptyForm: FormData = {
  nome: "", email: "", telefone: "", cargo: "", linkedin: "", github: "", linkCurriculo: "", sobreVoce: "", porqueInside: "",
};

// --- FUNÇÕES FORMATADORAS ---

const formatName = (value: string) => {
  return value.replace(/([A-Za-zÀ-ÖØ-öø-ÿ]+)/g, (word) => {
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  });
};

const formatPhone = (value: string) => {
  let v = value.replace(/\D/g, ""); 
  if (v.length > 11) v = v.substring(0, 11); 
  
  if (v.length <= 2) return v;
  if (v.length === 3) return `(${v.substring(0, 2)}) ${v.substring(2)}`;
  if (v.length <= 7) return `(${v.substring(0, 2)}) ${v.substring(2, 3)} ${v.substring(3)}`;
  return `(${v.substring(0, 2)}) ${v.substring(2, 3)} ${v.substring(3, 7)}-${v.substring(7)}`;
};

// ------------------------------------------

export default function TrabalheConoscoPage() {
  const [form, setForm] = useState<FormData>(emptyForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "success">("idle");
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement>(null);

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
    
    setErrors({});
    setSubmitState("sending");

    if (formRef.current) {
      emailjs.sendForm(
        'service_nkr54ru',
        'template_2vbi96u', 
        formRef.current,
        'Qubq0dnAnKjhAgvi4'
      )
      .then((result) => {
          console.log("Enviado com sucesso!", result.text);
          setSubmitState("success");
          setTimeout(() => {
            setSubmitState("idle");
            setForm(emptyForm);
          }, 4000);
      }, (error) => {
          console.error("Erro ao enviar:", error.text);
          alert("Ocorreu um erro ao enviar. Tente novamente mais tarde.");
          setSubmitState("idle");
      });
    }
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
              <h1 className="text-3xl sm:text-5xl font-heading font-bold mb-4 mt-8">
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
            {submitState === "success" ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="gradient-card rounded-2xl p-16 text-center box-glow border border-primary/30 min-h-[500px] flex flex-col justify-center"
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
                {/* Cabecalho da janela com os 3 pontinhos */}
                <div className="flex items-center px-4 py-3 bg-muted/20 rounded-t-2xl border border-b-0 border-border/50 h-10">
                  <div className="flex gap-1.5 ml-auto">
                    <div className="w-3 h-3 rounded-full bg-destructive/40" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/40" />
                    <div className="w-3 h-3 rounded-full bg-primary/40" />
                  </div>
                </div>

                <form ref={formRef} onSubmit={handleSubmit} className="gradient-card rounded-b-2xl rounded-t-none p-8 sm:p-10 space-y-5 border border-border/50 border-t-0 relative">
                  
                  {submitState === "sending" && (
                    <div className="absolute inset-0 z-20 bg-background/80 backdrop-blur-sm rounded-b-2xl flex flex-col items-center justify-center">
                       <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}>
                          <Loader2 className="w-12 h-12 text-primary mb-4" />
                       </motion.div>
                       <p className="font-mono text-primary font-bold tracking-widest text-sm">PROCESSANDO...</p>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">NOME COMPLETO *</label>
                      <input 
                        name="nome" 
                        type="text" 
                        placeholder="Seu nome" 
                        value={form.nome} 
                        onChange={e => set("nome", formatName(e.target.value))} 
                        onFocus={() => setFocusedField("nome")} 
                        onBlur={() => setFocusedField(null)} 
                        className={inputCls("nome")} 
                      />
                      {errors.nome && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.nome}</p>}
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">EMAIL *</label>
                      <input 
                        name="email" 
                        type="email" 
                        placeholder="seu@email.com" 
                        value={form.email} 
                        // Forçando letras minúsculas:
                        onChange={e => set("email", e.target.value.toLowerCase())} 
                        onFocus={() => setFocusedField("email")} 
                        onBlur={() => setFocusedField(null)} 
                        className={inputCls("email")} 
                      />
                      {errors.email && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.email}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">TELEFONE *</label>
                      <input 
                        name="telefone" 
                        type="tel" 
                        placeholder="(00) 0 0000-0000" 
                        value={form.telefone} 
                        onChange={e => set("telefone", formatPhone(e.target.value))} 
                        onFocus={() => setFocusedField("telefone")} 
                        onBlur={() => setFocusedField(null)} 
                        className={inputCls("telefone")} 
                      />
                      {errors.telefone && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.telefone}</p>}
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                        <Briefcase className="w-3 h-3" /> CARGO PRETENDIDO *
                      </label>
                      <input 
                        name="cargo" 
                        type="text" 
                        placeholder="Ex: Desenvolvedor Front-End" 
                        value={form.cargo} 
                        // Formatação aplicada ao cargo também:
                        onChange={e => set("cargo", formatName(e.target.value))} 
                        onFocus={() => setFocusedField("cargo")} 
                        onBlur={() => setFocusedField(null)} 
                        className={inputCls("cargo")} 
                      />
                      {errors.cargo && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.cargo}</p>}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                        <Linkedin className="w-3 h-3" /> LINKEDIN
                      </label>
                      <input name="linkedin" type="url" placeholder="https://linkedin.com/in/seu-perfil" value={form.linkedin} onChange={e => set("linkedin", e.target.value)} onFocus={() => setFocusedField("linkedin")} onBlur={() => setFocusedField(null)} className={inputCls("linkedin")} />
                    </div>
                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                        <Github className="w-3 h-3" /> GITHUB
                      </label>
                      <input name="github" type="url" placeholder="https://github.com/seu-usuario" value={form.github} onChange={e => set("github", e.target.value)} onFocus={() => setFocusedField("github")} onBlur={() => setFocusedField(null)} className={inputCls("github")} />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                      <Link2 className="w-3 h-3" /> LINK DO CURRÍCULO (GDRIVE, NOTION, ETC) *
                    </label>
                    <input name="linkCurriculo" type="url" placeholder="https://..." value={form.linkCurriculo} onChange={e => set("linkCurriculo", e.target.value)} onFocus={() => setFocusedField("linkCurriculo")} onBlur={() => setFocusedField(null)} className={inputCls("linkCurriculo")} />
                    {errors.linkCurriculo && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.linkCurriculo}</p>}
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">SOBRE VOCÊ *</label>
                    <textarea name="sobreVoce" rows={4} placeholder="Conte um pouco sobre sua experiência e habilidades..." value={form.sobreVoce} onChange={e => set("sobreVoce", e.target.value)} onFocus={() => setFocusedField("sobreVoce")} onBlur={() => setFocusedField(null)} className={`${inputCls("sobreVoce")} resize-none`} />
                    {errors.sobreVoce && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.sobreVoce}</p>}
                  </div>

                  <div>
                    <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">POR QUE A INSIDE EDUC? *</label>
                    <textarea name="porqueInside" rows={3} placeholder="O que te motiva a fazer parte do nosso time?" value={form.porqueInside} onChange={e => set("porqueInside", e.target.value)} onFocus={() => setFocusedField("porqueInside")} onBlur={() => setFocusedField(null)} className={`${inputCls("porqueInside")} resize-none`} />
                    {errors.porqueInside && <p className="mt-1 text-xs text-destructive font-mono">⚠ {errors.porqueInside}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={submitState === "sending"}
                    className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl gradient-green font-bold text-foreground transition-all duration-300 hover:scale-[1.02] box-glow hover:box-glow-strong overflow-hidden disabled:opacity-70 disabled:hover:scale-100"
                  >
                    <span className="relative z-10 flex items-center gap-2 font-mono">
                      {submitState === "sending" ? (
                         <> <Loader2 className="w-4 h-4 animate-spin" /> ENVIANDO... </>
                      ) : (
                         <> ENVIAR CANDIDATURA <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" /> </>
                      )}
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