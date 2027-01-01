import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  BrainCircuit,
  ChevronDown,
  Code2,
  Globe,
  GraduationCap,
  Lightbulb,
  Rocket,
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

// Mola sem rebote para suavizar o parallax em scrolls discretos (rodinha do mouse)
const parallaxSpring = {
  stiffness: 120,
  damping: 28,
  restDelta: 0.05,
};

// Máscaras radiais + lineares dissolvem as bordas retangulares das fotos no fundo da página
const heroImageMask = {
  maskImage:
    "radial-gradient(ellipse 85% 75% at 50% 42%, black 20%, transparent 100%), linear-gradient(to bottom, black 0%, black 48%, transparent 96%)",
  maskComposite: "intersect" as const,
  WebkitMaskImage:
    "radial-gradient(ellipse 85% 75% at 50% 42%, black 20%, transparent 100%), linear-gradient(to bottom, black 0%, black 48%, transparent 96%)",
  WebkitMaskComposite: "source-in" as const,
};

const sectionImageMask = {
  maskImage:
    "radial-gradient(ellipse 82% 74% at 50% 50%, black 18%, transparent 96%), linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
  maskComposite: "intersect" as const,
  WebkitMaskImage:
    "radial-gradient(ellipse 82% 74% at 50% 50%, black 18%, transparent 96%), linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
  WebkitMaskComposite: "source-in" as const,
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

// Camada fixa (fora do parallax) que garante contraste para o texto e fusão contínua nas bordas
function ImageAtmosphere({
  variant = "standard",
}: {
  variant?: "hero" | "standard" | "future";
}) {
  return (
    <div className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-background/60" />
      <div
        className={`absolute inset-0 bg-gradient-to-b ${
          variant === "hero"
            ? "from-background/40 via-background/50 to-background"
            : "from-background/55 via-background/35 to-background/60"
        }`}
      />

      <div
        className={`absolute h-80 w-80 transform-gpu rounded-full bg-primary/15 blur-[120px] ${
          variant === "hero"
            ? "left-[10%] top-[15%]"
            : "right-[8%] top-[10%]"
        }`}
      />

      <div
        className={`absolute h-72 w-72 transform-gpu rounded-full bg-[#00BF63]/10 blur-[120px] ${
          variant === "future"
            ? "bottom-[5%] left-[12%]"
            : "bottom-[10%] right-[12%]"
        }`}
      />

      {/* Fusão contínua nas 4 bordas para eliminar quebras entre seções */}
      <div
        className={`absolute inset-x-0 top-0 bg-gradient-to-b ${
          variant === "hero"
            ? "h-20 from-background/70 to-transparent"
            : "h-24 from-background via-background/85 to-transparent sm:h-32"
        }`}
      />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background via-background/85 to-transparent sm:h-32" />
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background via-background/70 to-transparent sm:w-44 lg:w-64" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background via-background/70 to-transparent sm:w-44 lg:w-64" />
    </div>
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

  const heroYRaw = useTransform(heroProgress, [0, 1], [0, 60]);
  const techYRaw = useTransform(techProgress, [0, 1], [-24, 24]);
  const futureYRaw = useTransform(futureProgress, [0, 1], [-22, 22]);

  const heroY = useSpring(heroYRaw, parallaxSpring);
  const techY = useSpring(techYRaw, parallaxSpring);
  const futureY = useSpring(futureYRaw, parallaxSpring);

  const [showBoot, setShowBoot] = useState(false);

  // Exibe a animação de boot apenas uma vez por sessão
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

      <section
        ref={heroRef}
        className="relative flex min-h-[82svh] items-center justify-center overflow-hidden bg-background sm:min-h-[86svh]"
      >
        <div className="absolute inset-0 overflow-hidden bg-background">
          <motion.div
            style={{ y: heroY }}
            className="absolute inset-[-10%] transform-gpu will-change-transform"
          >
            <img
              src={heroBg}
              alt=""
              width={1920}
              height={1080}
              decoding="async"
              className="h-full w-full scale-110 object-cover opacity-50 blur-[1px] saturate-75"
              style={heroImageMask}
            />
          </motion.div>

          <ImageAtmosphere variant="hero" />
        </div>

        <CircuitLines />

        <motion.div
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.06, 0.16, 0.06],
          }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute right-1/4 top-1/4 h-96 w-96 transform-gpu rounded-full bg-primary/20 blur-[120px]"
        />

        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.05, 0.14, 0.05],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-1/4 left-1/4 h-80 w-80 transform-gpu rounded-full bg-primary/15 blur-[100px]"
        />

        <div className="pointer-events-none absolute left-5 top-5 h-10 w-10 rounded-tl-lg border-l border-t border-primary/20 sm:left-8 sm:top-8 sm:h-12 sm:w-12" />
        <div className="pointer-events-none absolute right-5 top-5 h-10 w-10 rounded-tr-lg border-r border-t border-primary/20 sm:right-8 sm:top-8 sm:h-12 sm:w-12" />
        <div className="pointer-events-none absolute bottom-5 left-5 h-10 w-10 rounded-bl-lg border-b border-l border-primary/20 sm:bottom-8 sm:left-8 sm:h-12 sm:w-12" />
        <div className="pointer-events-none absolute bottom-5 right-5 h-10 w-10 rounded-br-lg border-b border-r border-primary/20 sm:bottom-8 sm:right-8 sm:h-12 sm:w-12" />

        <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center px-6 pb-16 pt-24 text-center">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothTransition, delay: 0.1 }}
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(0,191,99,0.85)]" />
            Soluções Educacionais
          </motion.span>

          {/* O TypewriterText já renderiza "Transformando a ...", evitando duplicar o texto */}
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothTransition, delay: 0.2 }}
            className="mb-5 min-h-[2.25em] max-w-4xl text-balance text-4xl font-heading font-bold leading-[1.08] tracking-tight text-foreground drop-shadow-sm sm:text-5xl md:text-6xl lg:text-[4.5rem]"
          >
            <TypewriterText />
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ ...smoothTransition, delay: 0.35 }}
            className="mb-5 h-px w-20 bg-gradient-to-r from-transparent via-primary/70 to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothTransition, delay: 0.4 }}
            className="mb-8 max-w-[38rem] text-balance text-base leading-[1.7] text-foreground/75 drop-shadow-sm sm:text-lg"
          >
            Onde tecnologia e educação convergem para criar experiências de
            aprendizado que transcendem o convencional e moldam os líderes de
            amanhã.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...smoothTransition, delay: 0.55 }}
            className="flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4"
          >
            <motion.button
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={hoverTransition}
              onClick={() => navigate("/solucoes")}
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-primary/40 gradient-green px-7 py-3.5 text-sm font-semibold text-foreground shadow-[0_10px_28px_rgba(0,191,99,0.28)] transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(0,191,99,0.4)] sm:w-auto sm:px-8 sm:text-base"
            >
              <span className="relative z-10 flex items-center gap-2">
                Conheça nossas soluções
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />
              </span>

              <div className="absolute inset-0 translate-x-[-200%] bg-gradient-to-r from-transparent via-foreground/15 to-transparent transition-transform duration-700 group-hover:translate-x-[200%]" />
            </motion.button>

            <motion.button
              whileHover={{ y: -2, scale: 1.015 }}
              whileTap={{ scale: 0.985 }}
              transition={hoverTransition}
              onClick={() => navigate("/falar-conosco")}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-foreground/15 bg-background/40 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary sm:w-auto sm:px-8 sm:text-base"
            >
              Fale conosco
            </motion.button>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 6, 0], opacity: [0.4, 0.85, 0.4] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute bottom-5 left-1/2 z-10 -translate-x-1/2"
        >
          <ChevronDown className="h-5 w-5 text-primary/70" />
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-background px-6 py-12 sm:py-14 lg:py-16">
        <div className="absolute inset-0 grid-pattern opacity-5" />

        <div className="relative mx-auto max-w-6xl">
          <AnimatedSection>
            <div className="mb-8 text-center sm:mb-10">
              <h2 className="mb-3 text-3xl font-heading font-bold sm:text-5xl">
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

          <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-2">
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

                      <p className="text-justify text-sm leading-relaxed text-muted-foreground">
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

      <section
        ref={techRef}
        className="relative isolate overflow-hidden bg-background py-12 sm:py-16"
      >
        <div className="absolute inset-0 -z-10 overflow-hidden bg-background">
          <motion.div
            style={{ y: techY }}
            className="absolute inset-[-10%] transform-gpu will-change-transform"
          >
            <img
              src={sectionTech}
              alt=""
              width={1920}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full scale-110 object-cover opacity-45 blur-[1px] saturate-75"
              style={sectionImageMask}
            />
          </motion.div>

          <ImageAtmosphere variant="standard" />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-6">
          <AnimatedSection>
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-7">
                <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
                  <BrainCircuit className="h-3.5 w-3.5" />
                  Tecnologia & Educação
                </span>

                <h2 className="mb-4 text-balance text-3xl font-heading font-bold leading-[1.12] tracking-tight text-foreground sm:text-4xl xl:text-[2.65rem]">
                  A tecnologia é a ponte entre o{" "}
                  <span className="text-primary">presente e o futuro</span>
                </h2>

                <div className="mb-5 h-0.5 w-16 rounded-full bg-gradient-to-r from-primary to-transparent" />

                <div className="space-y-3.5 text-[15px] leading-[1.75] text-foreground/80 sm:text-base">
                  <p className="hyphens-auto text-justify">
                    A tecnologia está transformando a maneira como acessamos informações, desenvolvemos habilidades e compartilhamos conhecimento. Na educação, ferramentas digitais, plataformas interativas e novas metodologias estão ampliando as possibilidades de ensino e aprendizagem, tornando os processos mais dinâmicos, conectados e eficientes.
                  </p>

                  <p className="hyphens-auto text-justify">
                    A integração entre tecnologia e educação permite criar novos ambientes de aprendizagem, desenvolver recursos digitais e explorar diferentes formas de transmitir conhecimento. Afinal, aprender também é acompanhar as mudanças do mundo e descobrir novas possibilidades por meio da tecnologia.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3.5 lg:col-span-5 lg:gap-4">
                {pillars.map((pillar, index) => (
                  <motion.div
                    key={pillar.label}
                    whileHover={{
                      y: -4,
                      borderColor: "rgba(0, 191, 99, 0.45)",
                      boxShadow: "0px 14px 32px rgba(0, 0, 0, 0.28)",
                    }}
                    whileTap={{ scale: 0.99 }}
                    transition={cardTransition}
                    className="group relative flex cursor-pointer items-center gap-5 overflow-hidden rounded-2xl border border-foreground/10 bg-background/50 p-4 shadow-[0_8px_24px_rgba(0,0,0,0.18)] backdrop-blur-md transition-colors duration-300 hover:bg-background/65 sm:p-5"
                  >
                    <div className="absolute inset-y-4 left-0 w-[3px] rounded-r-full bg-primary/0 transition-colors duration-300 group-hover:bg-primary" />

                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-primary/25 bg-primary/15 text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-foreground">
                      <pillar.icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex items-center justify-between gap-3">
                        <h4 className="font-heading text-base font-bold tracking-tight text-foreground transition-colors duration-300 group-hover:text-primary">
                          {pillar.label}
                        </h4>

                        <span className="font-mono text-[11px] font-medium tracking-widest text-primary/60 transition-colors duration-300 group-hover:text-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-foreground/75">
                        {pillar.text}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section
        ref={futureRef}
        className="relative isolate overflow-hidden bg-background py-12 sm:py-16"
      >
        <div className="absolute inset-0 -z-10 overflow-hidden bg-background">
          <motion.div
            style={{ y: futureY }}
            className="absolute inset-[-10%] transform-gpu will-change-transform"
          >
            <img
              src={sectionFuture}
              alt=""
              width={1920}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full scale-110 object-cover opacity-45 blur-[1px] saturate-75"
              style={sectionImageMask}
            />
          </motion.div>

          <ImageAtmosphere variant="future" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-6">
          <AnimatedSection>
            <div className="flex flex-col items-center text-center">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-primary backdrop-blur-sm">
                <Rocket className="h-3.5 w-3.5" />
                Visão de Futuro
              </span>

              <h2 className="mb-4 max-w-4xl text-balance text-3xl font-heading font-bold leading-[1.12] tracking-tight text-foreground drop-shadow-sm sm:text-4xl md:text-5xl lg:text-[3.5rem]">
                O amanhã pertence a quem
                <br className="hidden sm:block" />{" "}
                <span className="text-primary">
                  entende a urgência do hoje
                </span>
              </h2>

              <div className="mb-5 h-px w-20 bg-gradient-to-r from-transparent via-primary/70 to-transparent" />

              <p className="mb-7 max-w-[39rem] text-balance text-base leading-[1.7] text-foreground/75 drop-shadow-sm sm:text-lg">
                A cada dia surgem novas profissões, novas linguagens, novas
                formas de pensar. A Inside Educ prepara você e sua instituição
                para navegar nesse novo mundo com confiança, criatividade e
                competência técnica.
              </p>

              <div className="flex w-full flex-col items-center justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4">
                <motion.button
                  whileHover={{ y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  transition={hoverTransition}
                  onClick={() => navigate("/sobre")}
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl border border-primary/40 gradient-green px-7 py-3.5 text-sm font-semibold text-foreground shadow-[0_10px_28px_rgba(0,191,99,0.28)] transition-shadow duration-300 hover:shadow-[0_14px_34px_rgba(0,191,99,0.4)] sm:w-auto sm:px-8 sm:text-base"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Conheça a Inside Educ
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 sm:h-5 sm:w-5" />
                  </span>

                  <div className="absolute inset-0 translate-x-[-200%] bg-gradient-to-r from-transparent via-foreground/15 to-transparent transition-transform duration-700 group-hover:translate-x-[200%]" />
                </motion.button>

                <motion.button
                  whileHover={{ y: -2, scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  transition={hoverTransition}
                  onClick={() => navigate("/projetos")}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-foreground/15 bg-background/40 px-7 py-3.5 text-sm font-semibold text-foreground backdrop-blur-md transition-colors duration-300 hover:border-primary/50 hover:bg-primary/10 hover:text-primary sm:w-auto sm:px-8 sm:text-base"
                >
                  Ver projetos
                </motion.button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <section className="relative overflow-hidden bg-background px-6 py-10 sm:py-12">
        <div className="relative mx-auto max-w-3xl text-center">
          <AnimatedSection>
            <div className="relative rounded-2xl gradient-card p-7 sm:p-9">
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