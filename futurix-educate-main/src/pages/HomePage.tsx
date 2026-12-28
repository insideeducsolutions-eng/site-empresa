
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Lightbulb,
  BookOpen,
  BrainCircuit,
  Rocket,
  GraduationCap,
  Code2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";

import heroBg from "@/assets/hero-bg.jpg";
import sectionTech from "@/assets/section-tech.jpg";
import sectionFuture from "@/assets/section-future.jpg";

import TypewriterText from "@/components/TypewriterText";
import PageLayout from "@/components/PageLayout";
import CircuitLines from "@/components/CircuitLines";
import AnimatedSection from "@/components/AnimatedSection";

const smoothTransition = {
  duration: 0.7,
  ease: [0.22, 1, 0.36, 1] as const,
};

const hoverTransition = {
  duration: 0.3,
  ease: "easeOut" as const,
};

const cardTransition = {
  type: "spring" as const,
  stiffness: 280,
  damping: 20,
};

const features = [
  {
    icon: BrainCircuit,
    title: "Inteligência Artificial na Educação",
    description:
      "Algoritmos adaptativos que personalizam a jornada de aprendizado de cada aluno em tempo real.",
  },
  {
    icon: Code2,
    title: "Plataformas Interativas",
    description:
      "Ambientes digitais imersivos com gamificação, realidade aumentada e simulações práticas.",
  },
  {
    icon: GraduationCap,
    title: "Metodologias Inovadoras",
    description:
      "Aprendizado baseado em projetos reais, pensamento computacional e resolução de problemas.",
  },
  {
    icon: Rocket,
    title: "Preparação para o Futuro",
    description:
      "Habilidades do século XXI: programação, análise de dados, liderança digital e criatividade.",
  },
];

const pillars = [
  {
    icon: Lightbulb,
    label: "Inovação",
    text: "Soluções que desafiam o convencional e redefinem a educação.",
  },
  {
    icon: BookOpen,
    label: "Conhecimento",
    text: "Conteúdos de alta qualidade criados por especialistas do mercado.",
  },
  {
    icon: Globe,
    label: "Impacto Global",
    text: "Transformando comunidades através da democratização do ensino.",
  },
];

function ImageAtmosphere({
  variant = "standard",
}: {
  variant?: "hero" | "standard" | "future";
}) {
  const isHero = variant === "hero";
  const isFuture = variant === "future";

  return (
    <>
      <div
        className={`absolute inset-0 ${
          isHero
            ? "bg-background/40"
            : isFuture
              ? "bg-background/45"
              : "bg-background/40"
        }`}
      />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_15%,hsl(var(--background)/0.18)_65%,hsl(var(--background)/0.48)_100%)]" />

      <div
        className={`absolute inset-x-0 top-0 ${
          isHero ? "h-48 sm:h-64" : "h-64 sm:h-80"
        } bg-gradient-to-b from-background via-background/75 to-transparent`}
      />

      <div
        className={`absolute inset-x-0 bottom-0 ${
          isHero ? "h-56 sm:h-72" : "h-64 sm:h-80"
        } bg-gradient-to-t from-background via-background/75 to-transparent`}
      />

      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background/85 via-background/40 to-transparent sm:w-48 lg:w-72" />

      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background/85 via-background/40 to-transparent sm:w-48 lg:w-72" />

      <div
        className={`absolute rounded-full bg-primary/20 blur-[110px] ${
          isHero
            ? "left-[10%] top-[15%] h-72 w-72 opacity-40"
            : "right-[8%] top-[10%] h-80 w-80 opacity-30"
        }`}
      />

      <div
        className={`absolute rounded-full bg-[#00BF63]/15 blur-[120px] ${
          isFuture
            ? "bottom-[10%] left-[12%] h-80 w-80 opacity-40"
            : "bottom-[15%] right-[12%] h-72 w-72 opacity-30"
        }`}
      />

      <div className="absolute inset-0 bg-[linear-gradient(180deg,hsl(var(--background)/0.12)_0%,transparent_25%,transparent_70%,hsl(var(--background)/0.2)_100%)]" />
    </>
  );
}

function BootOverlay({ onComplete }: { onComplete: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.6, delay: 2.2, ease: "easeInOut" }}
      onAnimationComplete={onComplete}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: [0.8, 1.08, 1], opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 flex h-24 w-24 items-center justify-center rounded-3xl gradient-green box-glow-strong"
      >
        <Lightbulb className="h-12 w-12 text-foreground" />
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, ...smoothTransition }}
        className="text-center text-2xl font-heading font-bold sm:text-3xl"
      >
        <span className="text-primary">Inside</span> Educ
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="mt-2 font-mono text-sm text-muted-foreground"
      >
        Soluções Educacionais
      </motion.p>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1.1, duration: 1, ease: "easeInOut" }}
        className="mt-8 h-0.5 w-32 origin-left rounded-full bg-primary/50"
      />
    </motion.div>
  );
}

export default function HomePage() {
  const navigate = useNavigate();

  const heroRef = useRef<HTMLElement | null>(null);
  const techRef = useRef<HTMLElement | null>(null);
  const futureRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const { scrollYProgress: techProgress } = useScroll({
    target: techRef,
    offset: ["start end", "end start"],
  });

  const { scrollYProgress: futureProgress } = useScroll({
    target: futureRef,
    offset: ["start end", "end start"],
  });

  const heroY = useTransform(heroProgress, [0, 1], [0, 85]);
  const techY = useTransform(techProgress, [0, 1], [-35, 35]);
  const futureY = useTransform(futureProgress, [0, 1], [-30, 30]);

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
      {showBoot && <BootOverlay onComplete={() => setShowBoot(false)} />}

      {/* ================= HERO ================= */}
      <section
        ref={heroRef}
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: heroY }}
            className="absolute inset-[-10%] will-change-transform"
          >
            <img
              src={heroBg}
              alt=""
              width={1920}
              height={1080}
              className="h-full w-full scale-110 object-cover"
            />

            <ImageAtmosphere variant="hero" />
          </motion.div>
        </div>

        <CircuitLines />

        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.25, 0.1],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="absolute right-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[120px]"
        />

        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.08, 0.2, 0.08],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-1/4 left-1/4 h-80 w-80 rounded-full bg-primary/15 blur-[100px]"
        />

        <div className="absolute left-8 top-8 h-16 w-16 rounded-tl-lg border-l-2 border-t-2 border-primary/30" />
        <div className="absolute right-8 top-8 h-16 w-16 rounded-tr-lg border-r-2 border-t-2 border-primary/30" />
        <div className="absolute bottom-8 left-8 h-16 w-16 rounded-bl-lg border-b-2 border-l-2 border-primary/30" />
        <div className="absolute bottom-8 right-8 h-16 w-16 rounded-br-lg border-b-2 border-r-2 border-primary/30" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 py-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothTransition, delay: 0.2 }}
            className="mb-6 text-4xl font-heading font-bold leading-[1.05] sm:text-6xl lg:text-8xl"
          >
            Transformando <br />
            <TypewriterText />
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothTransition, delay: 0.4 }}
            className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl"
          >
            Onde tecnologia e educação convergem para criar experiências de
            aprendizado que transcendem o convencional e moldam os líderes de
            amanhã.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothTransition, delay: 0.6 }}
            className="flex flex-col justify-center gap-4 sm:flex-row"
          >
            <motion.button
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={hoverTransition}
              onClick={() => navigate("/solucoes")}
              className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl gradient-green px-8 py-4 font-bold text-foreground box-glow hover:box-glow-strong"
            >
              <span className="relative z-10 flex items-center gap-2">
                Conheça nossas soluções
                <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>

              <div className="absolute inset-0 translate-x-[-200%] bg-gradient-to-r from-transparent via-foreground/10 to-transparent transition-transform duration-700 group-hover:translate-x-[200%]" />
            </motion.button>

            <motion.button
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              transition={hoverTransition}
              onClick={() => navigate("/falar-conosco")}
              className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary/40 px-8 py-4 font-bold text-primary backdrop-blur-sm transition-colors duration-300 hover:border-primary/60 hover:bg-primary/10"
            >
              Fale conosco
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 7, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        >
          <ChevronDown className="h-6 w-6 text-primary/70" />
        </motion.div>
      </section>

      {/* ================= FEATURES ================= */}
      <section className="relative overflow-hidden px-6 py-20 sm:py-24">
        <div className="absolute inset-0 grid-pattern opacity-5" />

        <div className="relative mx-auto max-w-6xl">
          <AnimatedSection>
            <div className="mb-12 text-center sm:mb-14">
              <h2 className="mb-4 text-3xl font-heading font-bold sm:text-5xl">
                O futuro da educação
                <br />
                <span className="text-primary text-glow">começa aqui</span>
              </h2>

              <p className="mx-auto max-w-xl text-muted-foreground">
                Combinamos inteligência artificial, design thinking e
                pedagogia moderna para criar experiências de aprendizado
                únicas.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {features.map((feature, index) => (
              <AnimatedSection key={feature.title} delay={index * 0.08}>
                <motion.div
                  whileHover={{
                    y: -9,
                    scale: 1.025,
                    boxShadow: "0px 18px 40px rgba(0, 191, 99, 0.16)",
                    borderColor: "rgba(0, 191, 99, 0.55)",
                  }}
                  whileTap={{
                    scale: 0.985,
                    y: -3,
                    boxShadow: "0px 12px 28px rgba(0, 191, 99, 0.2)",
                  }}
                  transition={cardTransition}
                  className="group relative h-full cursor-pointer overflow-hidden rounded-2xl border border-transparent gradient-card p-6"
                >
                  <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-primary/5 blur-[60px] transition-colors duration-500 group-hover:bg-primary/10" />

                  <div className="relative z-10 flex items-start gap-4">
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl gradient-green box-glow transition-shadow duration-300 group-hover:box-glow-strong">
                      <feature.icon className="h-6 w-6 text-foreground" />
                    </div>

                    <div>
                      <h3 className="mb-2 font-heading text-lg font-bold transition-colors duration-300 group-hover:text-primary">
                        {feature.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TECHNOLOGY + EDUCATION ================= */}
      <section
        ref={techRef}
        className="relative overflow-hidden py-24 sm:py-28"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: techY }}
            className="absolute inset-[-8%] will-change-transform"
          >
            <img
              src={sectionTech}
              alt=""
              width={1920}
              height={800}
              loading="lazy"
              className="h-full w-full scale-110 object-cover"
            />

            <ImageAtmosphere variant="standard" />
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6">

          {/* TÍTULO CENTRALIZADO */}
          <AnimatedSection>
            <div className="mx-auto mb-12 max-w-4xl text-center sm:mb-16">

              <h2 className="text-3xl font-heading font-bold leading-tight sm:text-5xl lg:text-6xl">
                A tecnologia é a ponte entre o{" "}
                <span className="text-primary text-glow">
                  presente e o futuro
                </span>
              </h2>

              <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-primary shadow-[0_0_15px_rgba(0,191,99,0.5)]" />
            </div>
          </AnimatedSection>

          {/* DUAS COLUNAS */}
          <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">

            {/* CARD PRINCIPAL COM TRANSPARÊNCIA */}
            <AnimatedSection>
              <motion.div
                whileHover={{
                  y: -4,
                  borderColor: "rgba(0,191,99,0.35)",
                }}
                transition={hoverTransition}
                className="relative flex h-full flex-col justify-center overflow-hidden rounded-2xl border border-white/15 bg-[#002B50]/45 p-7 shadow-[0_20px_60px_rgba(0,0,0,0.18)] backdrop-blur-md sm:p-9"
              >
                <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/10 blur-[70px]" />

                <div className="relative z-10">
                  <div className="mb-6 flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl gradient-green shadow-[0_0_20px_rgba(0,191,99,0.2)]">
                      <BrainCircuit className="h-5 w-5 text-foreground" />
                    </div>

                    <div>
                      <span className="block text-sm font-bold text-white">
                        Educação do futuro
                      </span>
                      <span className="text-xs text-white/55">
                        Inovação e transformação digital
                      </span>
                    </div>
                  </div>

                  <p className="mb-6 text-sm leading-8 text-white/90 sm:text-base">
                    Vivemos em uma era onde a inteligência artificial, a
                    realidade virtual e o big data estão revolucionando cada
                    aspecto da nossa vida. A educação não pode ficar para trás.
                    Na Inside Educ, acreditamos que o aprendizado do futuro é
                    imersivo, personalizado e acessível a todos.
                  </p>

                  <div className="mb-6 h-px w-full bg-gradient-to-r from-primary/40 via-white/10 to-transparent" />

                  <p className="text-sm leading-8 text-white/90 sm:text-base">
                    Nossos projetos conectam salas de aula físicas e digitais,
                    criando ecossistemas de aprendizado que preparam estudantes
                    para carreiras que ainda nem existem. Porque o futuro não
                    espera — e nós também não.
                  </p>
                </div>
              </motion.div>
            </AnimatedSection>

            {/* PILARES COM TRANSPARÊNCIA */}
            <div className="flex flex-col justify-center gap-5">
              {pillars.map((pillar, index) => (
                <AnimatedSection key={pillar.label} delay={index * 0.12}>
                  <motion.div
                    whileHover={{
                      x: 5,
                      y: -4,
                      scale: 1.015,
                      boxShadow: "0px 15px 35px rgba(0, 191, 99, 0.15)",
                      borderColor: "rgba(0, 191, 99, 0.45)",
                    }}
                    whileTap={{
                      scale: 0.985,
                    }}
                    transition={cardTransition}
                    className="group relative flex min-h-[112px] cursor-pointer items-center gap-5 overflow-hidden rounded-2xl border border-white/15 bg-[#002B50]/40 p-5 shadow-lg shadow-black/10 backdrop-blur-md transition-colors duration-300 hover:bg-[#00345B]/55 sm:p-6"
                  >
                    <div className="absolute -right-10 -top-10 h-28 w-28 rounded-full bg-primary/10 opacity-0 blur-[45px] transition-opacity duration-500 group-hover:opacity-100" />

                    <div className="relative z-10 flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl gradient-green shadow-[0_0_18px_rgba(0,191,99,0.2)] transition-transform duration-300 group-hover:scale-110">
                      <pillar.icon className="h-6 w-6 text-foreground" />
                    </div>

                    <div className="relative z-10">
                      <h4 className="mb-2 font-heading text-base font-bold text-white transition-colors duration-300 group-hover:text-primary">
                        {pillar.label}
                      </h4>

                      <p className="text-sm leading-relaxed text-white/65">
                        {pillar.text}
                      </p>
                    </div>
                  </motion.div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRANSIÇÃO ENTRE SEÇÕES ================= */}
      <div
        aria-hidden="true"
        className="relative z-10 h-20 overflow-hidden bg-background sm:h-28"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background to-background" />

        <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-primary/10 to-transparent" />

        <div className="absolute left-1/2 top-1/2 h-32 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-[80px]" />
      </div>

      {/* ================= FUTURE / CTA ================= */}
      <section
        ref={futureRef}
        className="relative overflow-hidden py-20 sm:py-24"
      >
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            style={{ y: futureY }}
            className="absolute inset-[-8%] will-change-transform"
          >
            <img
              src={sectionFuture}
              alt=""
              width={1920}
              height={800}
              loading="lazy"
              className="h-full w-full scale-110 object-cover opacity-60"
            />

            <ImageAtmosphere variant="future" />
          </motion.div>
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <AnimatedSection>
            <div>
              <h2 className="mb-5 text-3xl font-heading font-bold leading-tight sm:text-5xl lg:text-6xl">
                O amanhã pertence a quem{" "}
                <span className="text-primary text-glow">
                  entende a urgência do hoje
                </span>
              </h2>

              <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-muted-foreground">
                A cada dia surgem novas profissões, novas linguagens, novas
                formas de pensar. A Inside Educ prepara você e sua instituição
                para navegar nesse novo mundo com confiança, criatividade e
                competência técnica.
              </p>

              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <motion.button
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={hoverTransition}
                  onClick={() => navigate("/sobre")}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl gradient-green px-8 py-4 font-bold text-foreground box-glow hover:box-glow-strong"
                >
                  Conheça um pouco mais sobre a Inside Educ
                  <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                </motion.button>

                <motion.button
                  whileHover={{ y: -3, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  transition={hoverTransition}
                  onClick={() => navigate("/projetos")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border-2 border-primary/40 px-8 py-4 font-bold text-primary transition-colors duration-300 hover:border-primary/60 hover:bg-primary/10"
                >
                  Ver projetos
                </motion.button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ================= QUOTE ================= */}
      <section className="px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <AnimatedSection>
            <div className="relative rounded-2xl gradient-card p-8 sm:p-10">
              <blockquote className="mb-4 text-xl font-heading font-medium italic leading-relaxed sm:text-2xl">
                Produzir tecnologia qualquer um pode fazer. Ensinar a usar e
                trazer isso de acordo com as diversas realidades brasileiras é
                algo que só a Inside Educ está disposta a fazer.
              </blockquote>

              <p className="font-mono text-sm text-primary">
                — Carlos Lima e Rayana Cardoso, CTO e CEO da Inside Educ
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
}
