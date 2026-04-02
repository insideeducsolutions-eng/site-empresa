import { motion } from "framer-motion";
import { ArrowRight, Zap, ChevronDown, Cpu, Globe, Layers } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import ParticleField from "@/components/ParticleField";
import TypewriterText from "@/components/TypewriterText";
import AnimatedCounter from "@/components/AnimatedCounter";
import PageLayout from "@/components/PageLayout";
import CircuitLines from "@/components/CircuitLines";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <PageLayout>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0">
          <img src={heroBg} alt="" className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-background/75" />
        </div>

        <CircuitLines />

        {/* Animated orbs */}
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

        {/* HUD corners */}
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
            <span className="text-sm font-semibold text-primary tracking-wide font-mono">EDUCAÇÃO DO FUTURO</span>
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
            A Inside Educ desenvolve soluções inovadoras para revolucionar o aprendizado e preparar pessoas para os desafios do futuro digital.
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

          {/* Stats */}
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
    </PageLayout>
  );
}
