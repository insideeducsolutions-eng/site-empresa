import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Rocket, Heart, Eye, ChevronRight } from "lucide-react";
import techProposito from "@/assets/tech-proposito.jpg";

const values = [
  {
    icon: Rocket,
    title: "Missão",
    text: "Democratizar o acesso à educação tecnológica de qualidade, capacitando indivíduos e organizações para o futuro digital.",
    code: "mission.execute()",
    tag: "CORE_01",
  },
  {
    icon: Eye,
    title: "Visão",
    text: "Ser referência global em soluções educacionais que integram tecnologia, inovação e impacto social.",
    code: "vision.render()",
    tag: "CORE_02",
  },
  {
    icon: Heart,
    title: "Valores",
    text: "Inovação contínua, excelência educacional, inclusão, colaboração e compromisso com resultados transformadores.",
    code: "values.load()",
    tag: "CORE_03",
  },
];

export default function PropositoPage() {
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Hero */}
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden mb-20 group">
              <img src={techProposito} alt="Propósito da Inside Educ" loading="lazy" width={800} height={600} className="w-full h-64 sm:h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 font-mono">
                  // PROPÓSITO
                </span>
                <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                  Nosso <span className="text-primary text-glow">Propósito</span>
                </h1>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              const isFlipped = flipped === i;
              return (
                <AnimatedSection key={v.title} delay={i * 0.15}>
                  <div
                    className="relative h-[320px] cursor-pointer [perspective:1000px]"
                    onClick={() => setFlipped(isFlipped ? null : i)}
                  >
                    <motion.div
                      animate={{ rotateY: isFlipped ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 30 }}
                      className="relative w-full h-full [transform-style:preserve-3d]"
                    >
                      {/* Front */}
                      <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl overflow-hidden">
                        <div className="h-full gradient-card border border-border/50 rounded-2xl p-8 flex flex-col group hover:border-primary/30 transition-all duration-500">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-[9px] font-mono text-primary/50 tracking-widest">{v.tag}</span>
                            <div className="flex gap-1">
                              <div className="w-2 h-2 rounded-full bg-primary/30" />
                              <div className="w-2 h-2 rounded-full bg-primary/20" />
                              <div className="w-2 h-2 rounded-full bg-primary/10" />
                            </div>
                          </div>
                          <div className="flex items-center justify-between mb-6 mt-2">
                            <motion.div whileHover={{ rotate: 10 }} className="w-14 h-14 rounded-xl gradient-green flex items-center justify-center box-glow">
                              <Icon className="w-7 h-7 text-foreground" />
                            </motion.div>
                            <ChevronRight className="w-5 h-5 text-primary/40 group-hover:text-primary transition-colors" />
                          </div>
                          <h3 className="text-xl font-heading font-bold mb-3">{v.title}</h3>
                          <p className="text-muted-foreground leading-relaxed flex-1 text-sm">{v.text}</p>
                          <div className="mt-4 pt-3 border-t border-border/30">
                            <div className="flex items-center gap-2">
                              <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                              <span className="text-[10px] font-mono text-primary/40">$ {v.code}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Back */}
                      <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl overflow-hidden">
                        <div className="h-full bg-gradient-to-br from-primary/20 via-background to-primary/10 border border-primary/40 rounded-2xl p-8 flex flex-col items-center justify-center text-center box-glow">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={isFlipped ? { scale: 1 } : { scale: 0 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="w-20 h-20 rounded-2xl gradient-green flex items-center justify-center mb-6 box-glow-strong"
                          >
                            <Icon className="w-10 h-10 text-foreground" />
                          </motion.div>
                          <h3 className="text-2xl font-heading font-bold mb-4 text-primary text-glow">{v.title}</h3>
                          <p className="text-foreground/80 leading-relaxed text-sm">{v.text}</p>
                          <div className="mt-6 text-[10px] font-mono text-primary/50">↻ Clique para voltar</div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
