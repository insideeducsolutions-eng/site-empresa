import AnimatedSection from "../AnimatedSection";
import { Rocket, Heart, Eye } from "lucide-react";

const values = [
  { icon: Rocket, title: "Missão", text: "Democratizar o acesso à educação tecnológica de qualidade, capacitando indivíduos e organizações para o futuro digital." },
  { icon: Eye, title: "Visão", text: "Ser referência global em soluções educacionais que integram tecnologia, inovação e impacto social." },
  { icon: Heart, title: "Valores", text: "Inovação contínua, excelência educacional, inclusão, colaboração e compromisso com resultados transformadores." },
];

export default function PropositoSection() {
  return (
    <section id="proposito" className="py-24 px-6 relative">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="relative z-10 max-w-5xl mx-auto">
        <AnimatedSection>
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Por que existimos</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-12">
            Nosso <span className="text-primary text-glow">Propósito</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-8">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <AnimatedSection key={v.title} delay={i * 0.15}>
                <div className="gradient-card rounded-xl p-8 h-full transition-all duration-300 hover:scale-105 hover:box-glow group">
                  <div className="w-14 h-14 rounded-xl gradient-green flex items-center justify-center mb-6 group-hover:animate-pulse-glow">
                    <Icon className="w-7 h-7 text-foreground" />
                  </div>
                  <h3 className="text-xl font-heading font-semibold mb-3">{v.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{v.text}</p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
