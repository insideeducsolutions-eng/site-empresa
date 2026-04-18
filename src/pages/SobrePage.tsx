import AnimatedSection from "@/components/AnimatedSection";
import HolographicCard from "@/components/HolographicCard";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Monitor, Globe, Brain, GraduationCap, Lightbulb, Code } from "lucide-react";
import techSobre from "@/assets/tech-sobre.jpg";

const expertises = [
  { icon: Monitor, label: "Plataformas Personalizadas" },
  { icon: Globe, label: "Inclusão Digital" },
  { icon: Brain, label: "Inteligência Artificial" },
  { icon: Code, label: "Softwares" },
  { icon: GraduationCap, label: "Cursos e Capacitações" },
  { icon: Lightbulb, label: "Consultorias" },
];

export default function SobrePage() {
  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden bg-background">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Hero image */}
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden mb-20 group">
              <img src={techSobre} alt="Tecnologia educacional" loading="lazy" width={800} height={600} className="w-full h-64 sm:h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
          
                <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                  Sobre a <span className="text-primary text-glow">Inside Educ</span>
                </h1>
              </div>
              {/* HUD overlay */}
              <div className="absolute top-4 right-4 text-[10px] font-mono text-primary/50 text-right">
                <div>SYSTEM.INSIDE_EDUC</div>
                <div>v01.00.2026</div>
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
            
            </AnimatedSection>

            {/* Grid de Cards com auto-rows-fr para forçar o mesmo tamanho em todos */}
            <AnimatedSection delay={0.2} className="h-full">
              <div className="grid grid-cols-2 gap-4 auto-rows-fr h-full">
                {expertises.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="h-full">
                      <HolographicCard className="h-full">
                        {/* min-h-[140px] e h-full garantem que o conteúdo estique por igual */}
                        <div className="p-4 sm:p-6 text-center flex flex-col items-center justify-center h-full min-h-[140px] group">
                          <Icon className="w-8 h-8 text-primary mx-auto mb-3 group-hover:scale-110 group-hover:text-glow transition-all duration-300 flex-shrink-0" />
                          <div className="text-sm sm:text-base font-heading font-bold text-foreground leading-tight flex-grow flex items-center justify-center">
                            {item.label}
                          </div>
                        </div>
                      </HolographicCard>
                    </div>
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