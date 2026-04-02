import { useState } from "react";
import { z } from "zod";
import AnimatedSection from "../AnimatedSection";
import { Send, CheckCircle } from "lucide-react";

const schema = z.object({
  nome: z.string().trim().min(1, "Nome é obrigatório").max(100),
  email: z.string().trim().email("Email inválido").max(255),
  assunto: z.string().trim().min(1, "Assunto é obrigatório").max(200),
  mensagem: z.string().trim().min(1, "Mensagem é obrigatória").max(2000),
});

type FormData = z.infer<typeof schema>;

export default function FalarConoscoSection() {
  const [form, setForm] = useState<FormData>({ nome: "", email: "", assunto: "", mensagem: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [submitted, setSubmitted] = useState(false);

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

  const inputClass = (field: keyof FormData) =>
    `w-full px-4 py-3 rounded-lg bg-muted border transition-all duration-300 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary/50 ${
      errors[field] ? "border-destructive" : "border-border"
    }`;

  return (
    <section id="falar-conosco" className="py-24 px-6 relative">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="relative z-10 max-w-2xl mx-auto">
        <AnimatedSection>
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Mensagem</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-8">
            Falar <span className="text-primary text-glow">Conosco</span>
          </h2>
        </AnimatedSection>

        <AnimatedSection delay={0.2}>
          {submitted ? (
            <div className="gradient-card rounded-xl p-12 text-center box-glow">
              <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-heading font-semibold mb-2">Mensagem enviada!</h3>
              <p className="text-muted-foreground">Entraremos em contato em breve.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="gradient-card rounded-xl p-8 space-y-5">
              {(["nome", "email", "assunto"] as const).map(field => (
                <div key={field}>
                  <input
                    type={field === "email" ? "email" : "text"}
                    placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                    value={form[field]}
                    onChange={e => setForm(prev => ({ ...prev, [field]: e.target.value }))}
                    className={inputClass(field)}
                  />
                  {errors[field] && <p className="mt-1 text-xs text-destructive">{errors[field]}</p>}
                </div>
              ))}
              <div>
                <textarea
                  placeholder="Sua mensagem"
                  rows={5}
                  value={form.mensagem}
                  onChange={e => setForm(prev => ({ ...prev, mensagem: e.target.value }))}
                  className={inputClass("mensagem") + " resize-none"}
                />
                {errors.mensagem && <p className="mt-1 text-xs text-destructive">{errors.mensagem}</p>}
              </div>
              <button
                type="submit"
                className="group w-full flex items-center justify-center gap-2 px-6 py-4 rounded-lg gradient-green font-semibold text-foreground transition-all duration-300 hover:scale-[1.02] box-glow hover:box-glow-strong"
              >
                Enviar mensagem
                <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </form>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}
