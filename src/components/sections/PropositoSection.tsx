import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";
import { Rocket, Heart, Eye, ArrowUpRight } from "lucide-react";

const values = [
  { icon: Rocket, title: "Missão", text: "Democratizar o acesso à educação tecnológica de qualidade, capacitando indivíduos e organizações para o futuro digital.", color: "from-primary/20 to-primary/5" },
  { icon: Eye, title: "Visão", text: "Ser referência global em soluções educacionais que integram tecnologia, inovação e impacto social.", color: "from-primary/15 to-primary/5" },
  { icon: Heart, title: "Valores", text: "Inovação contínua, excelência educacional, inclusão, colaboração e compromisso com resultados transformadores.", color: "from-primary/10 to-primary/5" },
];

export default function PropositoSection() {
  return (
    <section id="proposito" className="py-28 px-6 relative overflow-hidden">
      {/* Diagonal line decoration */}
      <div className="absolute inset-0 opacity-[0.03]">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="absolute h-px bg-primary" style={{
            width: "200%", top: `${i * 12}%`, left: "-50%",
            transform: `rotate(-15deg)`,
          }} />
        ))}
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
              Por que existimos
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold">
              Nosso <span className="text-primary text-glow">Propósito</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <AnimatedSection key={v.title} delay={i * 0.15}>
                <motion.div
                  whileHover={{ y: -8, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="group relative h-full"
                >
                  <div className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${v.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                  <div className="relative gradient-card rounded-2xl p-8 h-full min-h-[280px] flex flex-col border border-border/50 group-hover:border-primary/30 transition-all duration-500">
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-14 h-14 rounded-xl gradient-green flex items-center justify-center group-hover:box-glow transition-all duration-500">
                        <Icon className="w-7 h-7 text-foreground" />
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0" />
                    </div>
                    <h3 className="text-xl font-heading font-bold mb-3">{v.title}</h3>
                    <p className="text-muted-foreground leading-relaxed flex-1">{v.text}</p>
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
