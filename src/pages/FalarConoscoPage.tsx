import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Send, CheckCircle, Terminal, CalendarDays, ExternalLink, ArrowLeft } from "lucide-react";

const schema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  assunto: z.string().trim().min(1, "Assunto é obrigatório").max(200),
  mensagem: z.string().trim().min(1, "Mensagem é obrigatória").max(2000),
});

type FormData = z.infer<typeof schema>;

const GOOGLE_CALENDAR_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0?gv=true";

export default function FalarConoscoPage() {
  const [form, setForm] = useState<FormData>({ nome: "", email: "", assunto: "", mensagem: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [waUrl, setWaUrl] = useState("");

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
    
    // Formatação estruturada em texto simulando um documento
    const phoneNumber = "5584999917871";
    const textoMensagem = `*FICHA DE CONTATO - INSIDE EDUC* 📄\n\n*👤 Nome:* ${form.nome}\n*📧 E-mail:* ${form.email}\n*📌 Assunto:* ${form.assunto}\n\n*💬 Mensagem:*\n${form.mensagem}`;
    const generatedUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(textoMensagem)}`;
    
    setWaUrl(generatedUrl);
    setSubmitted(true);

    // Disparo automático para o WhatsApp
    const link = document.createElement("a");
    link.href = generatedUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const fields: { key: keyof FormData; placeholder: string; type?: string; label: string }[] = [
    { key: "nome", placeholder: "Seu nome completo", label: "NOME" },
    { key: "email", placeholder: "Seu email", type: "email", label: "E-MAIL" },
    { key: "assunto", placeholder: "Assunto da mensagem", label: "ASSUNTO" },
  ];

  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-4xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-5xl font-heading font-bold mb-4">
                Fale <span className="text-primary text-glow">Conosco</span>
              </h1>
              <p className="text-muted-foreground">
                Envie sua mensagem ou agende uma reunião
              </p>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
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
                    <h3 className="text-2xl font-heading font-bold mb-2">Redirecionando...</h3>
                    <p className="text-muted-foreground mb-6">O WhatsApp será aberto com seus dados estruturados.</p>
                    
                    <a 
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 w-full sm:w-auto rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all box-glow mb-4"
                    >
                      Abrir WhatsApp <ExternalLink className="w-4 h-4" />
                    </a>

                    <div>
                      <button 
                        onClick={() => {
                          setSubmitted(false);
                          setForm({ nome: "", email: "", assunto: "", mensagem: "" });
                        }}
                        className="inline-flex items-center justify-center gap-2 text-xs font-mono text-muted-foreground hover:text-primary transition-colors mt-2"
                      >
                        <ArrowLeft className="w-3 h-3" /> VOLTAR
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="relative">
                    <div className="flex items-center gap-2 px-4 py-3 bg-muted/20 rounded-t-2xl border border-b-0 border-border/50">
                      <div className="flex gap-1.5 ml-auto">
                        <div className="w-3 h-3 rounded-full bg-destructive/40" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400/40" />
                        <div className="w-3 h-3 rounded-full bg-primary/40" />
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="gradient-card rounded-b-2xl rounded-t-none p-8 sm:p-10 space-y-5 border border-border/50 border-t-0">
                      {fields.map(({ key, placeholder, type, label }) => (
                        <div key={key}>
                          <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">{label}</label>
                          <input
                            type={type || "text"}
                            placeholder={placeholder}
                            value={form[key]}
                            onFocus={() => setFocusedField(key)}
                            onBlur={() => setFocusedField(null)}
                            onChange={e => setForm(prev => ({ ...prev, [key]: e.target.value }))}
                            className={`w-full px-5 py-4 rounded-xl bg-muted/50 border-2 transition-all duration-300 text-foreground placeholder:text-muted-foreground/60 focus:outline-none font-mono text-sm ${
                              errors[key]
                                ? "border-destructive focus:border-destructive"
                                : focusedField === key
                                ? "border-primary/50 box-glow"
                                : "border-border/50 hover:border-border"
                            }`}
                          />
                          {errors[key] && (
                            <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-destructive font-mono">
                              ⚠ {errors[key]}
                            </motion.p>
                          )}
                        </div>
                      ))}

                      <div>
                        <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">MENSAGEM</label>
                        <textarea
                          placeholder="Sua mensagem"
                          rows={5}
                          value={form.mensagem}
                          onFocus={() => setFocusedField("mensagem")}
                          onBlur={() => setFocusedField(null)}
                          onChange={e => setForm(prev => ({ ...prev, mensagem: e.target.value }))}
                          className={`w-full px-5 py-4 rounded-xl bg-muted/50 border-2 transition-all duration-300 text-foreground placeholder:text-muted-foreground/60 focus:outline-none resize-none font-mono text-sm ${
                            errors.mensagem
                              ? "border-destructive focus:border-destructive"
                              : focusedField === "mensagem"
                              ? "border-primary/50 box-glow"
                              : "border-border/50 hover:border-border"
                          }`}
                        />
                        {errors.mensagem && (
                          <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-destructive font-mono">
                            ⚠ {errors.mensagem}
                          </motion.p>
                        )}
                      </div>

                      <button
                        type="submit"
                        className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl gradient-green font-bold text-foreground transition-all duration-300 hover:scale-[1.02] box-glow hover:box-glow-strong overflow-hidden"
                      >
                        <span className="relative z-10 flex items-center gap-2 font-mono">
                          ENVIAR MENSAGEM
                          <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                        </span>
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                      </button>
                    </form>
                  </div>
                )}
              </AnimatedSection>
            </div>

            <div className="lg:col-span-2">
              <AnimatedSection delay={0.4}>
                <div className="gradient-card rounded-2xl border border-border/50 overflow-hidden h-full flex flex-col">
                  <div className="p-6 border-b border-border/30">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 rounded-xl gradient-green flex items-center justify-center box-glow">
                        <CalendarDays className="w-6 h-6 text-foreground" />
                      </div>
                      <div>
                        <h3 className="text-lg font-heading font-bold">Agendar Reunião</h3>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      Prefere conversar ao vivo? Agende uma reunião diretamente na nossa agenda. 
                      Escolha o melhor horário e receba a confirmação por e-mail.
                    </p>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div className="space-y-4 mb-6">
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-mono text-primary font-bold">01</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">Escolha o horário</p>
                          <p className="text-xs text-muted-foreground">Selecione data e hora disponíveis na agenda</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-mono text-primary font-bold">02</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">Preencha seus dados</p>
                          <p className="text-xs text-muted-foreground">Nome, email e assunto da reunião</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                          <span className="text-xs font-mono text-primary font-bold">03</span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">Receba a confirmação</p>
                          <p className="text-xs text-muted-foreground">Link do Google Meet enviado por e-mail</p>
                        </div>
                      </div>
                    </div>

                    <a
                      href={GOOGLE_CALENDAR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl border-2 border-primary/40 font-bold text-primary backdrop-blur-sm transition-all duration-300 hover:bg-primary/10 hover:border-primary/60 hover:scale-[1.02] overflow-hidden"
                    >
                      <span className="relative z-10 flex items-center gap-2 font-mono text-sm">
                        <CalendarDays className="w-4 h-4" />
                        AGENDAR_REUNIÃO
                        <ExternalLink className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </a>

                    
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}