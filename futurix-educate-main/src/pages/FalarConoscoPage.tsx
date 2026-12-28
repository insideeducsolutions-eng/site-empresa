import { useState, useEffect } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Send, CheckCircle, CalendarDays, ExternalLink, ArrowLeft, Loader2 } from "lucide-react";

const schema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  assunto: z.string().trim().min(1, "Assunto é obrigatório").max(200),
  mensagem: z.string().trim().min(1, "Mensagem é obrigatória").max(2000),
});

type FormData = z.infer<typeof schema>;

const GOOGLE_CALENDAR_URL = "https://calendar.google.com/calendar/appointments/schedules/AcZssZ2OPzS6eH37RQhNa8C8YB2ttcp5haopuK4zrF7Bpaemiu8RC2-0LFLNrFfhSRQH6vyHugafSUBM?gv=true";

export default function FalarConoscoPage() {
  const [form, setForm] = useState<FormData>({ nome: "", email: "", assunto: "", mensagem: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  
  const [submitState, setSubmitState] = useState<"idle" | "redirecting" | "sent">("idle");
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [waUrl, setWaUrl] = useState("");

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (submitState === "redirecting") {
      timer = setTimeout(() => {
        setSubmitState("sent");
      }, 10000); 
    }
    return () => clearTimeout(timer);
  }, [submitState]);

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
    
    const phoneNumber = "5584999917871";
    const textoMensagem = `* OLÁ, INSIDERS! VOCÊS TÊM NOVO CHAMADO VIA SITE | INSIDE EDUC* \n\n*Dados do Contato:*\n▪️ *Nome:* ${form.nome}\n▪️ *E-mail:* ${form.email}\n\n*Detalhes da Solicitação:*\n▪️ *Assunto:* ${form.assunto}\n\n*Mensagem:*\n"${form.mensagem}"`;    
    const generatedUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(textoMensagem)}`;
    
    setWaUrl(generatedUrl);
    setSubmitState("redirecting");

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
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden bg-background">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Cabeçalho */}
          <AnimatedSection>
            <div className="text-center mb-12">
              <h1 className="text-3xl sm:text-5xl font-heading font-bold mb-4">
                Fale <span className="text-primary text-glow">Conosco</span>
              </h1>
              <p className="text-muted-foreground">
                Envie sua mensagem ou agende uma reunião diretamente na nossa agenda
              </p>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-5 gap-8 items-start">
            
            {/* Lado Esquerdo: Formulário */}
            <div className="lg:col-span-2">
              <AnimatedSection delay={0.2} className="h-full">
                {submitState !== "idle" ? (
                  <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="gradient-card rounded-2xl p-10 sm:p-16 text-center box-glow border border-primary/30 h-full flex flex-col items-center justify-center min-h-[500px]"
                  >
                    {submitState === "redirecting" && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col items-center">
                        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }}>
                          <Loader2 className="w-16 h-16 text-primary mx-auto mb-6" />
                        </motion.div>
                        <h3 className="text-2xl font-heading font-bold mb-2">Redirecionando...</h3>
                        <p className="text-muted-foreground mb-6">O WhatsApp está sendo aberto de forma segura.</p>
                        <a href={waUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-all font-mono text-xs border border-primary/30">
                          Tentar manualmente <ExternalLink className="w-3 h-3" />
                        </a>
                      </motion.div>
                    )}

                    {submitState === "sent" && (
                      <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center w-full">
                        <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
                        <h3 className="text-2xl font-heading font-bold mb-2">Mensagem Enviada!</h3>
                        <p className="text-muted-foreground mb-8">Tudo certo. Retornaremos o contato o mais rápido possível.</p>
                        <button onClick={() => { setSubmitState("idle"); setForm({ nome: "", email: "", assunto: "", mensagem: "" }); }} className="inline-flex items-center justify-center w-full gap-2 px-6 py-4 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-all box-glow font-mono text-sm">
                          <ArrowLeft className="w-4 h-4" /> VOLTAR PARA O FORMULÁRIO
                        </button>
                      </motion.div>
                    )}
                  </motion.div>
                ) : (
                  <div className="relative h-full flex flex-col">
                    <div className="flex items-center gap-2 px-4 py-3 bg-muted/20 rounded-t-2xl border border-b-0 border-border/50">
                      <div className="flex gap-1.5 ml-auto">
                        <div className="w-3 h-3 rounded-full bg-destructive/40" />
                        <div className="w-3 h-3 rounded-full bg-yellow-400/40" />
                        <div className="w-3 h-3 rounded-full bg-primary/40" />
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="gradient-card rounded-b-2xl rounded-t-none p-6 sm:p-8 space-y-5 border border-border/50 border-t-0 flex-1 flex flex-col justify-between">
                      <div className="space-y-5">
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
                              className={`w-full px-4 py-3 rounded-xl bg-muted/50 border-2 transition-all duration-300 text-foreground placeholder:text-muted-foreground/60 focus:outline-none font-mono text-sm ${
                                errors[key] ? "border-destructive focus:border-destructive" : focusedField === key ? "border-primary/50 box-glow" : "border-border/50 hover:border-border"
                              }`}
                            />
                            {errors[key] && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-destructive font-mono">⚠ {errors[key]}</motion.p>}
                          </div>
                        ))}

                        <div>
                          <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">MENSAGEM</label>
                          <textarea
                            placeholder="Sua mensagem"
                            rows={4}
                            value={form.mensagem}
                            onFocus={() => setFocusedField("mensagem")}
                            onBlur={() => setFocusedField(null)}
                            onChange={e => setForm(prev => ({ ...prev, mensagem: e.target.value }))}
                            className={`w-full px-4 py-3 rounded-xl bg-muted/50 border-2 transition-all duration-300 text-foreground placeholder:text-muted-foreground/60 focus:outline-none resize-none font-mono text-sm ${
                              errors.mensagem ? "border-destructive focus:border-destructive" : focusedField === "mensagem" ? "border-primary/50 box-glow" : "border-border/50 hover:border-border"
                            }`}
                          />
                          {errors.mensagem && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} className="mt-1.5 text-xs text-destructive font-mono">⚠ {errors.mensagem}</motion.p>}
                        </div>
                      </div>

                      <button type="submit" className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl gradient-green font-bold text-foreground transition-all duration-300 hover:scale-[1.02] box-glow hover:box-glow-strong overflow-hidden mt-6">
                        <span className="relative z-10 flex items-center gap-2 font-mono text-sm">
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

            {/* Lado Direito: Calendário com Moldura Reforçada */}
            <div className="lg:col-span-3">
              <AnimatedSection delay={0.4} className="h-full">
                <div className="gradient-card rounded-2xl border-2 border-primary/50 overflow-hidden flex flex-col h-full bg-background shadow-2xl box-glow">
                  {/* Cabeçalho do Calendário */}
                  <div className="p-4 sm:p-6 border-b-2 border-primary/20 flex items-center justify-between bg-background z-10 relative">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl gradient-green flex items-center justify-center box-glow shrink-0">
                        <CalendarDays className="w-5 h-5 text-foreground" />
                      </div>
                      <div>
                        <h3 className="text-lg font-heading font-bold leading-tight">Agendar Reunião</h3>
                        <p className="text-xs text-muted-foreground mt-0.5">Sincronizado em tempo real</p>
                      </div>
                    </div>
                  </div>

                  {/* iFrame do Google Agenda */}
                  <div className="w-full h-[600px] bg-white relative">
                    <iframe
                      src={GOOGLE_CALENDAR_URL}
                      style={{ border: 0 }}
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      title="Agendamento Inside Educ"
                      className="absolute inset-0"
                    />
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