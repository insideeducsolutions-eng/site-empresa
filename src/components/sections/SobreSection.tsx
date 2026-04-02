import AnimatedSection from "../AnimatedSection";
import { Users, Award, Globe } from "lucide-react";

const stats = [
  { icon: Users, value: "10K+", label: "Alunos impactados" },
  { icon: Award, value: "50+", label: "Projetos entregues" },
  { icon: Globe, value: "15+", label: "Parceiros" },
];

export default function SobreSection() {
  return (
    <section id="sobre" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Quem somos</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-6">
            Sobre a <span className="text-primary text-glow">Inside Educ</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-3xl leading-relaxed mb-12">
            Somos uma empresa dedicada a transformar a educação por meio da tecnologia. 
            Combinamos inovação, design e pedagogia para criar experiências de aprendizado 
            que preparam pessoas para os desafios do futuro. Acreditamos que a educação de 
            qualidade é o motor da transformação social.
          </p>
        </AnimatedSection>

        <div className="grid sm:grid-cols-3 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <AnimatedSection key={stat.label} delay={i * 0.15}>
                <div className="gradient-card rounded-xl p-6 text-center transition-all duration-300 hover:scale-105 hover:box-glow group">
                  <div className="w-12 h-12 rounded-lg gradient-green flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow">
                    <Icon className="w-6 h-6 text-foreground" />
                  </div>
                  <div className="text-3xl font-heading font-bold text-primary mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
