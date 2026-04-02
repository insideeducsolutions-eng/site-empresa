import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import HolographicCard from "@/components/HolographicCard";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Users, Award, Globe, TrendingUp } from "lucide-react";
import techSobre from "@/assets/tech-sobre.jpg";

const stats = [
  { icon: Users, value: 10000, suffix: "+", label: "Alunos impactados" },
  { icon: Award, value: 50, suffix: "+", label: "Projetos entregues" },
  { icon: Globe, value: 15, suffix: "+", label: "Parceiros estratégicos" },
  { icon: TrendingUp, value: 98, suffix: "%", label: "Taxa de satisfação" },
];

export default function SobrePage() {
  return (
    <PageLayout>
      <section className="min-h-screen py-28 px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Hero image */}
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden mb-20 group">
              <img src={techSobre} alt="Tecnologia educacional" loading="lazy" width={800} height={600} className="w-full h-64 sm:h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 font-mono">
                  // QUEM_SOMOS
                </span>
                <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                  Sobre a <span className="text-primary text-glow">Inside Educ</span>
                </h1>
              </div>
              {/* HUD overlay */}
              <div className="absolute top-4 right-4 text-[10px] font-mono text-primary/50 text-right">
                <div>SYS.INFO</div>
                <div>v2.0.26</div>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
            <AnimatedSection>
              <p className="text-muted-foreground text-lg leading-relaxed mb-6">
                Somos uma empresa dedicada a transformar a educação por meio da tecnologia. 
                Combinamos inovação, design e pedagogia para criar experiências de aprendizado 
                que preparam pessoas para os desafios do futuro.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8">
                Acreditamos que a educação de qualidade é o motor da transformação social. 
                Por isso, investimos em pesquisa, desenvolvimento e parcerias estratégicas 
                para entregar soluções que fazem a diferença.
              </p>
              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {["React", "AI/ML", "EdTech", "Cloud", "IoT", "VR/AR"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full text-xs font-mono text-primary border border-primary/20 bg-primary/5">
                    {tag}
                  </span>
                ))}
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, i) => {
                  const Icon = stat.icon;
                  return (
                    <HolographicCard key={stat.label}>
                      <div className="p-6 text-center">
                        <Icon className="w-6 h-6 text-primary mx-auto mb-3 group-hover:scale-110 transition-transform" />
                        <div className="text-2xl sm:text-3xl font-heading font-bold text-primary text-glow mb-1">
                          <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                        </div>
                        <div className="text-xs text-muted-foreground font-mono">{stat.label}</div>
                      </div>
                    </HolographicCard>
                  );
                })}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
