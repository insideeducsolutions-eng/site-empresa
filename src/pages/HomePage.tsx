import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Zap, ChevronDown, Cpu, Globe, Layers, Lightbulb, BookOpen, BrainCircuit, Rocket, GraduationCap, Code2, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import heroBg from "@/assets/hero-bg.jpg";
import sectionTech from "@/assets/section-tech.jpg";
import sectionFuture from "@/assets/section-future.jpg";

import TypewriterText from "@/components/TypewriterText";
import AnimatedCounter from "@/components/AnimatedCounter";
import PageLayout from "@/components/PageLayout";
import CircuitLines from "@/components/CircuitLines";
import AnimatedSection from "@/components/AnimatedSection";

const features = [
  {
    icon: BrainCircuit,
    title: "Inteligência Artificial na Educação",
    description: "Algoritmos adaptativos que personalizam a jornada de aprendizado de cada aluno em tempo real.",
  },
  {
    icon: Code2,
    title: "Plataformas Interativas",
    description: "Ambientes digitais imersivos com gamificação, realidade aumentada e simulações práticas.",
  },
  {
    icon: GraduationCap,
    title: "Metodologias Inovadoras",
    description: "Aprendizado baseado em projetos reais, pensamento computacional e resolução de problemas.",
  },
  {
    icon: Rocket,
    title: "Preparação para o Futuro",
    description: "Habilidades do século XXI: programação, análise de dados, liderança digital e criatividade.",
  },
];

const pillars = [
  { icon: Lightbulb, label: "Inovação", text: "Soluções que desafiam o convencional e redefinem a educação." },
  { icon: BookOpen, label: "Conhecimento", text: "Conteúdos de alta qualidade criados por especialistas do mercado." },
  { icon: Globe, label: "Impacto Global", text: "Transformando comunidades através da democratização do ensino." },
];

function BootOverlay() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2800);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 2.2 }}
      onAnimationComplete={() => setVisible(false)}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.3, 1], opacity: 1 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="w-24 h-24 rounded-3xl gradient-green flex items-center justify-center box-glow-strong mb-6"
      >
        <Lightbulb className="w-12 h-12 text-foreground" />
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
        className="text-2xl sm:text-3xl font-heading font-bold text-center"
      >
        <span className="text-primary">Inside</span> Educ
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="text-sm text-muted-foreground mt-2 font-mono"
      >
        Soluções Educacionais
      </motion.p>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.3, duration: 1 }}
        className="mt-8 w-32 h-0.5 rounded-full bg-primary/50 origin-left"
      />
    </motion.div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();
  const parallaxRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: parallaxRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);

  const [showBoot, setShowBoot] = useState(false);

  useEffect(() => {
    const key = "insideeduc_booted";
    if (!sessionStorage.getItem(key)) {
      setShowBoot(true);
      sessionStorage.setItem(key, "1");
    }
  }, []);

  return (
    <PageLayout>
      {showBoot && <BootOverlay />}

      {/* ===== HERO ===== */}
      <section ref={parallaxRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div className="absolute inset-0" style={{ y: heroY }}>
          <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-background/70" />
        </motion.div>

        <CircuitLines />

        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/4 right-1/4 w-96 h-96 rounded-full bg-primary/20 blur-[120px]"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.25, 0.1] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full bg-primary/15 blur-[100px]"
        />

        <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-primary/30 rounded-tl-lg" />
        <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-primary/30 rounded-tr-lg" />
        <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-primary/30 rounded-bl-lg" />
        <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-primary/30 rounded-br-lg" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/40 bg-primary/10 backdrop-blur-sm mb-8"
          >
            <Zap className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-semibold text-primary tracking-wide font-mono">SOLUÇÕES EDUCACIONAIS</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl lg:text-8xl font-heading font-bold leading-[1.05] mb-6"
          >
            Transformando a<br />
            <TypewriterText />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Onde tecnologia e educação convergem para criar experiências de aprendizado que transcendem o convencional e moldam os líderes de amanhã.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <button
              onClick={() => navigate("/solucoes")}
              className="group relative inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-green font-bold text-foreground transition-all duration-300 hover:scale-105 box-glow hover:box-glow-strong overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Conheça nossas soluções
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
            </button>
            <button
              onClick={() => navigate("/falar-conosco")}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-primary/40 font-bold text-primary backdrop-blur-sm transition-all duration-300 hover:bg-primary/10 hover:border-primary/60 hover:scale-105"
            >
              Fale conosco
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {[
              { icon: Cpu, value: 10000, suffix: "+", label: "Alunos" },
              { icon: Layers, value: 50, suffix: "+", label: "Projetos" },
              { icon: Globe, value: 98, suffix: "%", label: "Satisfação" },
            ].map((s) => (
              <motion.div
                key={s.label}
                whileHover={{ scale: 1.05 }}
                className="text-center p-4 rounded-xl border border-primary/10 bg-background/30 backdrop-blur-sm"
              >
                <s.icon className="w-5 h-5 text-primary mx-auto mb-2" />
                <div className="text-2xl sm:text-3xl font-heading font-bold text-primary text-glow">
                  <AnimatedCounter end={s.value} suffix={s.suffix} />
                </div>
                <div className="text-xs text-muted-foreground mt-1 font-mono uppercase tracking-wider">{s.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <ChevronDown className="w-6 h-6 text-primary/60" />
        </motion.div>
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent" />
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section className="relative py-24 px-6 overflow-hidden">
        <div className="absolute inset-0 grid-pattern opacity-5" />
        <div className="max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-xs font-mono text-primary mb-4">
                <Sparkles className="w-3 h-3" /> O QUE NOS DIFERENCIA
              </span>
              <h2 className="text-3xl sm:text-5xl font-heading font-bold mb-4">
                O futuro da educação<br />
                <span className="text-primary text-glow">começa aqui</span>
              </h2>
              <p className="text-muted-foreground max-w-xl mx-auto">
                Combinamos inteligência artificial, design thinking e pedagogia moderna para criar experiências de aprendizado únicas.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <AnimatedSection key={f.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -4 }}
                  className="group relative p-6 rounded-2xl gradient-card hover:border-primary/40 transition-all duration-500 overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-[60px] group-hover:bg-primary/10 transition-all" />
                  <div className="relative z-10 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl gradient-green flex items-center justify-center flex-shrink-0 box-glow group-hover:box-glow-strong transition-all">
                      <f.icon className="w-6 h-6 text-foreground" />
                    </div>
                    <div>
                      <h3 className="text-lg font-heading font-bold mb-2 group-hover:text-primary transition-colors">{f.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TECH + EDUCATION PARALLAX ===== */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={sectionTech} alt="" className="w-full h-full object-cover" loading="lazy" width={1920} height={800} />
          <div className="absolute inset-0 bg-background/80" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6">
          <AnimatedSection>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-xs font-mono text-primary mb-6">
                  <BrainCircuit className="w-3 h-3" /> TECNOLOGIA & EDUCAÇÃO
                </span>
                <h2 className="text-3xl sm:text-5xl font-heading font-bold mb-6 leading-tight">
                  A tecnologia é a ponte entre o{" "}
                  <span className="text-primary text-glow">presente e o futuro</span>
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Vivemos em uma era onde a inteligência artificial, a realidade virtual e o big data estão revolucionando 
                  cada aspecto da nossa vida. A educação não pode ficar para trás. Na Inside Educ, acreditamos que o 
                  aprendizado do futuro é imersivo, personalizado e acessível a todos.
                </p>
                <p className="text-muted-foreground leading-relaxed">
                  Nossos projetos conectam salas de aula físicas e digitais, criando ecossistemas de aprendizado que 
                  preparam estudantes para carreiras que ainda nem existem. Porque o futuro não espera — e nós também não.
                </p>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {pillars.map((p, i) => (
                  <motion.div
                    key={p.label}
                    initial={{ opacity: 0, x: 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.15, duration: 0.5 }}
                    viewport={{ once: true }}
                    whileHover={{ x: 8 }}
                    className="flex items-start gap-4 p-4 rounded-xl border border-primary/10 bg-background/40 backdrop-blur-sm hover:border-primary/30 transition-all"
                  >
                    <div className="w-10 h-10 rounded-lg gradient-green flex items-center justify-center flex-shrink-0 box-glow">
                      <p.icon className="w-5 h-5 text-foreground" />
                    </div>
                    <div>
                      <h4 className="font-heading font-bold text-sm mb-1">{p.label}</h4>
                      <p className="text-xs text-muted-foreground">{p.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== FUTURE / CTA SECTION ===== */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={sectionFuture} alt="" className="w-full h-full object-cover opacity-30" loading="lazy" width={1920} height={800} />
          <div className="absolute inset-0 bg-background/60" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <AnimatedSection>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 text-xs font-mono text-primary mb-6">
                <Rocket className="w-3 h-3" /> PREPARE-SE PARA O AMANHÃ
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-bold mb-6 leading-tight">
                O amanhã pertence a quem{" "}
                <span className="text-primary text-glow">aprende hoje</span>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
                A cada dia surgem novas profissões, novas linguagens, novas formas de pensar. 
                A Inside Educ prepara você e sua instituição para navegar nesse novo mundo com 
                confiança, criatividade e competência técnica.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button
                  onClick={() => navigate("/sobre")}
                  className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-green font-bold text-foreground transition-all duration-300 hover:scale-105 box-glow hover:box-glow-strong"
                >
                  Conheça nossa história
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  onClick={() => navigate("/projetos")}
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border-2 border-primary/40 font-bold text-primary transition-all duration-300 hover:bg-primary/10 hover:border-primary/60 hover:scale-105"
                >
                  Ver projetos
                </button>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ===== QUOTE SECTION ===== */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <AnimatedSection>
            <div className="relative p-10 rounded-2xl gradient-card">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 text-6xl text-primary/20 font-heading">"</div>
              <blockquote className="text-xl sm:text-2xl font-heading font-medium leading-relaxed mb-4 italic">
                A educação é a arma mais poderosa que você pode usar para mudar o mundo.
              </blockquote>
              <p className="text-sm text-primary font-mono">— Nelson Mandela</p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
}
