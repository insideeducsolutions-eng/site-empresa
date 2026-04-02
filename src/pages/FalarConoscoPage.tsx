import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Send, CheckCircle, Sparkles, Terminal } from "lucide-react";

const schema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  assunto: z.string().trim().min(1, "Assunto é obrigatório").max(200),
  mensagem: z.string().trim().min(1, "Mensagem é obrigatória").max(2000),
});

type FormData = z.infer<typeof schema>;

export default function FalarConoscoPage() {
  const [form, setForm] = useState<FormData>({ nome: "", email: "", assunto: "", mensagem: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);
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
    setErrors({});
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ nome: "", email: "", assunto: "", mensagem: "" });
    }, 3000);
  };

  const fields: { key: keyof FormData; placeholder: string; type?: string; label: string }[] = [
    { key: "nome", placeholder: "Seu nome completo", label: "NOME" },
    { key: "email", placeholder: "Seu email", type: "email", label: "EMAIL" },
    { key: "assunto", placeholder: "Assunto da mensagem", label: "ASSUNTO" },
  ];

  return (
    <PageLayout>
      <section className="min-h-screen py-28 px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-2xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-12">
              <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 font-mono">
                // MENSAGEM
              </span>
              <h1 className="text-3xl sm:text-5xl font-heading font-bold mb-4">
                Falar <span className="text-primary text-glow">Conosco</span>
              </h1>
              <p className="text-muted-foreground">
                Envie sua mensagem e retornaremos o mais breve possível.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            {submitted ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="gradient-card rounded-2xl p-16 text-center box-glow border border-primary/30"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                >
                  <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
                </motion.div>
                <h3 className="text-2xl font-heading font-bold mb-2">Mensagem enviada!</h3>
                <p className="text-muted-foreground">Entraremos em contato em breve.</p>
                <div className="mt-4 text-[10px] font-mono text-primary/40">STATUS: MSG_SENT_OK</div>
              </motion.div>
            ) : (
              <div className="relative">
                {/* Terminal header */}
                <div className="flex items-center gap-2 px-4 py-3 bg-muted/20 rounded-t-2xl border border-b-0 border-border/50">
                  <Terminal className="w-4 h-4 text-primary" />
                  <span className="text-xs font-mono text-muted-foreground">contato@insideeduc ~ $</span>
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
                      <Sparkles className="w-4 h-4" />
                      ENVIAR_MENSAGEM
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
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
