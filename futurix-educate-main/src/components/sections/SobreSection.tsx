import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";
import AnimatedCounter from "../AnimatedCounter";
import { Users, Award, Globe, TrendingUp } from "lucide-react";

const stats = [
  { icon: Users, value: 10000, suffix: "+", label: "Alunos impactados" },
  { icon: Award, value: 50, suffix: "+", label: "Projetos entregues" },
  { icon: Globe, value: 15, suffix: "+", label: "Parceiros estratégicos" },
  { icon: TrendingUp, value: 98, suffix: "%", label: "Taxa de satisfação" },
];

export default function SobreSection() {
  return (
    <section id="sobre" className="py-28 px-6 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-primary/5 blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-primary/3 blur-[80px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <AnimatedSection>
            <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
              Quem somos
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold leading-tight mb-6">
              Sobre a{" "}
              <span className="text-primary text-glow">Inside Educ</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Somos uma empresa dedicada a transformar a educação por meio da tecnologia. 
              Combinamos inovação, design e pedagogia para criar experiências de aprendizado 
              que preparam pessoas para os desafios do futuro.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Acreditamos que a educação de qualidade é o motor da transformação social. 
              Por isso, investimos em pesquisa, desenvolvimento e parcerias estratégicas 
              para entregar soluções que fazem a diferença.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="relative">
              {/* Decorative frame */}
              <div className="absolute -inset-4 rounded-2xl border border-primary/20 -rotate-3" />
              <div className="absolute -inset-4 rounded-2xl border border-primary/10 rotate-2" />
              <div className="gradient-card rounded-2xl p-10 relative">
                <div className="grid grid-cols-2 gap-6">
                  {stats.map((stat, i) => {
                    const Icon = stat.icon;
                    return (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1, duration: 0.5 }}
                        className="text-center p-4 rounded-xl hover:bg-primary/5 transition-colors duration-300 group"
                      >
                        <Icon className="w-6 h-6 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                        <div className="text-2xl sm:text-3xl font-heading font-bold text-primary text-glow mb-1">
                          <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                        </div>
                        <div className="text-xs text-muted-foreground">{stat.label}</div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
