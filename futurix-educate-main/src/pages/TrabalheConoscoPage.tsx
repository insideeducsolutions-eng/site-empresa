
import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { z } from "zod";
import emailjs from "@emailjs/browser";
import { jsPDF } from "jspdf";

import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";

import {
  ArrowRight,
  Zap,
  Users,
  Code,
  Heart,
  CheckCircle,
  Link2,
  Github,
  Linkedin,
  Briefcase,
  Loader2,
  AlertCircle,
} from "lucide-react";

// ==========================================
// CONFIGURAÇÕES DE ENVIO
// ==========================================

const EMAIL_CONFIG = {
  serviceId: "service_nkr54ru",
  templateId: "template_2vbi96u",
  publicKey: "Qubq0dnAnKjhAgvi4",
  recipient: "insideeduc.solutions@gmail.com",
};

// ==========================================
// BENEFÍCIOS
// ==========================================

const perks = [
  { icon: Zap, text: "Inteligência Artificial e Educação" },
  { icon: Users, text: "Plataformas e Softwares" },
  { icon: Code, text: "Tecnologia & Inovação" },
  { icon: Heart, text: "Impacto Social Real" },
];

// ==========================================
// VALIDAÇÃO DO FORMULÁRIO
// ==========================================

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
  nome: "",
  email: "",
  telefone: "",
  cargo: "",
  linkedin: "",
  github: "",
  linkCurriculo: "",
  sobreVoce: "",
  porqueInside: "",
};

// ==========================================
// FORMATADORES
// ==========================================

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

// ==========================================
// GERAÇÃO DO PDF INSTITUCIONAL
// ==========================================

function generateApplicationPDF(form: FormData): string {
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 20;
  const contentWidth = pageWidth - margin * 2;

  const navy = [0, 43, 80] as const;
  const green = [0, 191, 99] as const;
  const gray = [95, 110, 125] as const;

  let y = 20;

  // Cabeçalho institucional
  pdf.setFillColor(...navy);
  pdf.rect(0, 0, pageWidth, 43, "F");

  pdf.setFillColor(...green);
  pdf.rect(0, 43, pageWidth, 2, "F");

  pdf.setTextColor(255, 255, 255);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(23);

  pdf.text("INSIDE EDUC", margin, 19);

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(210, 225, 235);

  pdf.text("SOLUÇÕES EDUCACIONAIS", margin, 27);
  pdf.text("TECNOLOGIA • EDUCAÇÃO • INOVAÇÃO", margin, 34);

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(9);
  pdf.setTextColor(...green);

  pdf.text("NOVA CANDIDATURA", pageWidth - margin, 19, {
    align: "right",
  });

  y = 60;

  // Título
  pdf.setTextColor(...navy);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(19);

  pdf.text("Ficha de Candidatura", margin, y);

  y += 9;

  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.setTextColor(...gray);

  pdf.text(
    "Registro de interesse profissional - Inside Educ",
    margin,
    y
  );

  y += 12;

  // Linha divisória
  pdf.setDrawColor(...green);
  pdf.setLineWidth(0.7);
  pdf.line(margin, y, pageWidth - margin, y);

  y += 12;

  // Data
  const dataEnvio = new Date().toLocaleString("pt-BR");

  pdf.setFontSize(9);
  pdf.setTextColor(...gray);

  pdf.text(`Data de recebimento: ${dataEnvio}`, margin, y);

  y += 12;

  // Função para verificar espaço na página
  const checkPage = (requiredSpace: number) => {
    if (y + requiredSpace > pageHeight - 22) {
      pdf.addPage();
      y = 25;
    }
  };

  // Títulos de seção
  const addSection = (title: string) => {
    checkPage(18);

    pdf.setFillColor(235, 247, 241);
    pdf.roundedRect(margin, y - 5, contentWidth, 11, 2, 2, "F");

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(10);
    pdf.setTextColor(...navy);

    pdf.text(title.toUpperCase(), margin + 4, y + 2);

    y += 15;
  };

  // Campos do PDF
  const addField = (label: string, value: string) => {
    const safeValue = value?.trim() || "Não informado";

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(9);
    pdf.setTextColor(...navy);

    const labelLines = pdf.splitTextToSize(
      label,
      contentWidth
    );

    checkPage(labelLines.length * 5 + 12);

    pdf.text(labelLines, margin, y);

    y += labelLines.length * 5;

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);
    pdf.setTextColor(65, 75, 85);

    const lines = pdf.splitTextToSize(
      safeValue,
      contentWidth
    );

    checkPage(lines.length * 5 + 8);

    pdf.text(lines, margin, y);

    y += lines.length * 5 + 7;
  };

  // Dados pessoais
  addSection("01 - Dados do candidato");

  addField("Nome completo", form.nome);
  addField("E-mail", form.email);
  addField("Telefone", form.telefone);
  addField("Cargo pretendido", form.cargo);

  // Informações profissionais
  addSection("02 - Perfis profissionais");

  addField("LinkedIn", form.linkedin || "Não informado");
  addField("GitHub", form.github || "Não informado");
  addField("Link do currículo", form.linkCurriculo);

  // Perfil do candidato
  addSection("03 - Sobre o candidato");

  addField("Apresentação pessoal", form.sobreVoce);

  // Motivação
  addSection("04 - Motivação");

  addField("Por que deseja trabalhar na Inside Educ?", form.porqueInside);

  // Rodapé em todas as páginas
  const totalPages = pdf.getNumberOfPages();

  for (let i = 1; i <= totalPages; i++) {
    pdf.setPage(i);

    pdf.setDrawColor(220, 230, 235);
    pdf.line(
      margin,
      pageHeight - 17,
      pageWidth - margin,
      pageHeight - 17
    );

    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(8);
    pdf.setTextColor(...gray);

    pdf.text(
      "Inside Educ | Documento gerado automaticamente pelo site",
      margin,
      pageHeight - 10
    );

    pdf.text(
      `Página ${i} de ${totalPages}`,
      pageWidth - margin,
      pageHeight - 10,
      { align: "right" }
    );
  }

  // Retorna o PDF em Base64
  return pdf.output("datauristring");
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function TrabalheConoscoPage() {
  const [form, setForm] = useState<FormData>(emptyForm);

  const [errors, setErrors] = useState<
    Partial<Record<keyof FormData, string>>
  >({});

  const [submitState, setSubmitState] = useState<
    "idle" | "sending" | "success"
  >("idle");

  const [submitError, setSubmitError] = useState("");

  const [focusedField, setFocusedField] = useState<string | null>(null);

  const formRef = useRef<HTMLFormElement>(null);

  // ========================================
  // ENVIO DA CANDIDATURA
  // ========================================

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const result = schema.safeParse(form);

    if (!result.success) {
      const fieldErrors: typeof errors = {};

      result.error.issues.forEach((issue) => {
        const key = issue.path[0] as keyof FormData;
        fieldErrors[key] = issue.message;
      });

      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setSubmitError("");
    setSubmitState("sending");

    try {
      // 1. Gerar PDF
      const pdfBase64 = generateApplicationPDF(result.data);

      // 2. Preparar dados do e-mail
      const templateParams = {
        to_email: EMAIL_CONFIG.recipient,

        nome: result.data.nome,
        email: result.data.email,
        telefone: result.data.telefone,
        cargo: result.data.cargo,

        linkedin: result.data.linkedin || "Não informado",
        github: result.data.github || "Não informado",

        linkCurriculo: result.data.linkCurriculo,
        sobreVoce: result.data.sobreVoce,
        porqueInside: result.data.porqueInside,

        data_envio: new Date().toLocaleString("pt-BR"),

        assunto: `Nova candidatura - ${result.data.nome} | Inside Educ`,

        // Anexo PDF em Base64
        pdf_content: pdfBase64,
      };

      // 3. Enviar e-mail com PDF anexado
      await emailjs.send(
        EMAIL_CONFIG.serviceId,
        EMAIL_CONFIG.templateId,
        templateParams,
        {
          publicKey: EMAIL_CONFIG.publicKey,
        }
      );

      // 4. Sucesso
      setSubmitState("success");

      // Limpar formulário após alguns segundos
      window.setTimeout(() => {
        setSubmitState("idle");
        setForm(emptyForm);
      }, 5000);

    } catch (error) {
      console.error("Erro ao enviar candidatura:", error);

      setSubmitError(
        "Não foi possível enviar sua candidatura. Verifique sua conexão e tente novamente."
      );

      setSubmitState("idle");
    }
  };

  // ========================================
  // ATUALIZAÇÃO DOS CAMPOS
  // ========================================

  const set = (key: keyof FormData, value: string) => {
    setForm((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // ========================================
  // ESTILO DOS INPUTS
  // ========================================

  const inputCls = (key: keyof FormData) =>
    `w-full px-5 py-4 rounded-xl bg-muted/50 border-2 transition-all duration-300 text-foreground placeholder:text-muted-foreground/60 focus:outline-none font-mono text-sm ${
      errors[key]
        ? "border-destructive focus:border-destructive"
        : focusedField === key
        ? "border-primary/50 box-glow"
        : "border-border/50 hover:border-border"
    }`;

  // ========================================
  // INTERFACE
  // ========================================

  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden">

        <CircuitLines />

        <div className="relative z-10 max-w-3xl mx-auto w-full">

          {/* CABEÇALHO */}
          <AnimatedSection>
            <div className="text-center mb-12">

              <h1 className="text-3xl sm:text-5xl font-heading font-bold mb-4 mt-8">
                Trabalhe{" "}
                <span className="text-primary text-glow">
                  Conosco
                </span>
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

                      <span className="text-muted-foreground">
                        {perk.text}
                      </span>
                    </motion.div>
                  );
                })}

              </div>
            </div>
          </AnimatedSection>

          {/* FORMULÁRIO */}
          <AnimatedSection delay={0.2}>

            {submitState === "success" ? (

              // TELA DE SUCESSO
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="gradient-card rounded-2xl p-16 text-center box-glow border border-primary/30 min-h-[500px] flex flex-col justify-center"
              >

                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.2 }}
                >
                  <CheckCircle className="w-20 h-20 text-primary mx-auto mb-6" />
                </motion.div>

                <h3 className="text-2xl font-heading font-bold mb-2">
                  Candidatura enviada!
                </h3>

                <p className="text-muted-foreground">
                  Sua candidatura foi recebida com sucesso.
                  Analisaremos seu perfil e entraremos em contato.
                </p>

                <div className="mt-4 text-[10px] font-mono text-primary/40">
                  STATUS: APPLICATION_SENT_OK
                </div>

              </motion.div>

            ) : (

              <div className="relative">

                {/* CABEÇALHO DA JANELA */}
                <div className="flex items-center px-4 py-3 bg-muted/20 rounded-t-2xl border border-b-0 border-border/50 h-10">

                  <div className="flex gap-1.5 ml-auto">
                    <div className="w-3 h-3 rounded-full bg-destructive/40" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400/40" />
                    <div className="w-3 h-3 rounded-full bg-primary/40" />
                  </div>

                </div>

                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="gradient-card rounded-b-2xl rounded-t-none p-8 sm:p-10 space-y-5 border border-border/50 border-t-0 relative"
                >

                  {/* ANIMAÇÃO DE ENVIO */}
                  {submitState === "sending" && (

                    <div className="absolute inset-0 z-20 bg-background/80 backdrop-blur-sm rounded-b-2xl flex flex-col items-center justify-center">

                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          repeat: Infinity,
                          duration: 2,
                          ease: "linear",
                        }}
                      >
                        <Loader2 className="w-12 h-12 text-primary mb-4" />
                      </motion.div>

                      <p className="font-mono text-primary font-bold tracking-widest text-sm">
                        GERANDO PDF E ENVIANDO...
                      </p>

                      <p className="text-xs text-muted-foreground mt-2">
                        Aguarde enquanto processamos sua candidatura.
                      </p>

                    </div>
                  )}

                  {/* MENSAGEM DE ERRO */}
                  {submitError && (

                    <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4">

                      <AlertCircle className="w-5 h-5 text-destructive shrink-0" />

                      <p className="text-sm text-destructive">
                        {submitError}
                      </p>

                    </div>
                  )}

                  {/* NOME E EMAIL */}
                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">
                        NOME COMPLETO *
                      </label>

                      <input
                        name="nome"
                        type="text"
                        placeholder="Seu nome"
                        value={form.nome}
                        onChange={(e) => set("nome", formatName(e.target.value))}
                        onFocus={() => setFocusedField("nome")}
                        onBlur={() => setFocusedField(null)}
                        className={inputCls("nome")}
                      />

                      {errors.nome && (
                        <p className="mt-1 text-xs text-destructive font-mono">
                          ⚠ {errors.nome}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">
                        EMAIL *
                      </label>

                      <input
                        name="email"
                        type="email"
                        placeholder="seu@email.com"
                        value={form.email}
                        onChange={(e) => set("email", e.target.value.toLowerCase())}
                        onFocus={() => setFocusedField("email")}
                        onBlur={() => setFocusedField(null)}
                        className={inputCls("email")}
                      />

                      {errors.email && (
                        <p className="mt-1 text-xs text-destructive font-mono">
                          ⚠ {errors.email}
                        </p>
                      )}
                    </div>

                  </div>

                  {/* TELEFONE E CARGO */}
                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">
                        TELEFONE *
                      </label>

                      <input
                        name="telefone"
                        type="tel"
                        placeholder="(00) 0 0000-0000"
                        value={form.telefone}
                        onChange={(e) => set("telefone", formatPhone(e.target.value))}
                        onFocus={() => setFocusedField("telefone")}
                        onBlur={() => setFocusedField(null)}
                        className={inputCls("telefone")}
                      />

                      {errors.telefone && (
                        <p className="mt-1 text-xs text-destructive font-mono">
                          ⚠ {errors.telefone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                        <Briefcase className="w-3 h-3" />
                        CARGO PRETENDIDO *
                      </label>

                      <input
                        name="cargo"
                        type="text"
                        placeholder="Ex: Desenvolvedor Front-End"
                        value={form.cargo}
                        onChange={(e) => set("cargo", formatName(e.target.value))}
                        onFocus={() => setFocusedField("cargo")}
                        onBlur={() => setFocusedField(null)}
                        className={inputCls("cargo")}
                      />

                      {errors.cargo && (
                        <p className="mt-1 text-xs text-destructive font-mono">
                          ⚠ {errors.cargo}
                        </p>
                      )}
                    </div>

                  </div>

                  {/* REDES PROFISSIONAIS */}
                  <div className="grid sm:grid-cols-2 gap-5">

                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                        <Linkedin className="w-3 h-3" />
                        LINKEDIN
                      </label>

                      <input
                        name="linkedin"
                        type="url"
                        placeholder="https://linkedin.com/in/seu-perfil"
                        value={form.linkedin}
                        onChange={(e) => set("linkedin", e.target.value)}
                        onFocus={() => setFocusedField("linkedin")}
                        onBlur={() => setFocusedField(null)}
                        className={inputCls("linkedin")}
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                        <Github className="w-3 h-3" />
                        GITHUB
                      </label>

                      <input
                        name="github"
                        type="url"
                        placeholder="https://github.com/seu-usuario"
                        value={form.github}
                        onChange={(e) => set("github", e.target.value)}
                        onFocus={() => setFocusedField("github")}
                        onBlur={() => setFocusedField(null)}
                        className={inputCls("github")}
                      />
                    </div>

                  </div>

                  {/* CURRÍCULO */}
                  <div>
                    <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block flex items-center gap-1">
                      <Link2 className="w-3 h-3" />
                      LINK DO CURRÍCULO (GOOGLE DRIVE, NOTION...) *
                    </label>

                    <input
                      name="linkCurriculo"
                      type="url"
                      placeholder="https://..."
                      value={form.linkCurriculo}
                      onChange={(e) => set("linkCurriculo", e.target.value)}
                      onFocus={() => setFocusedField("linkCurriculo")}
                      onBlur={() => setFocusedField(null)}
                      className={inputCls("linkCurriculo")}
                    />

                    {errors.linkCurriculo && (
                      <p className="mt-1 text-xs text-destructive font-mono">
                        ⚠ {errors.linkCurriculo}
                      </p>
                    )}
                  </div>

                  {/* SOBRE VOCÊ */}
                  <div>
                    <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">
                      SOBRE VOCÊ *
                    </label>

                    <textarea
                      name="sobreVoce"
                      rows={4}
                      placeholder="Conte um pouco sobre sua experiência e habilidades..."
                      value={form.sobreVoce}
                      onChange={(e) => set("sobreVoce", e.target.value)}
                      onFocus={() => setFocusedField("sobreVoce")}
                      onBlur={() => setFocusedField(null)}
                      className={`${inputCls("sobreVoce")} resize-none`}
                    />

                    {errors.sobreVoce && (
                      <p className="mt-1 text-xs text-destructive font-mono">
                        ⚠ {errors.sobreVoce}
                      </p>
                    )}
                  </div>

                  {/* MOTIVAÇÃO */}
                  <div>
                    <label className="text-[10px] font-mono text-primary/60 uppercase tracking-wider mb-1.5 block">
                      POR QUE A INSIDE EDUC? *
                    </label>

                    <textarea
                      name="porqueInside"
                      rows={3}
                      placeholder="O que te motiva a fazer parte do nosso time?"
                      value={form.porqueInside}
                      onChange={(e) => set("porqueInside", e.target.value)}
                      onFocus={() => setFocusedField("porqueInside")}
                      onBlur={() => setFocusedField(null)}
                      className={`${inputCls("porqueInside")} resize-none`}
                    />

                    {errors.porqueInside && (
                      <p className="mt-1 text-xs text-destructive font-mono">
                        ⚠ {errors.porqueInside}
                      </p>
                    )}
                  </div>

                  {/* BOTÃO DE ENVIO */}
                  <button
                    type="submit"
                    disabled={submitState === "sending"}
                    className="group relative w-full flex items-center justify-center gap-3 px-6 py-4 rounded-xl gradient-green font-bold text-foreground transition-all duration-300 hover:scale-[1.02] box-glow hover:box-glow-strong overflow-hidden disabled:opacity-70 disabled:hover:scale-100"
                  >

                    <span className="relative z-10 flex items-center gap-2 font-mono">

                      {submitState === "sending" ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          PROCESSANDO...
                        </>
                      ) : (
                        <>
                          ENVIAR CANDIDATURA
                          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                        </>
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
