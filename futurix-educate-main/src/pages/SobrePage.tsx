
import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Monitor, Globe, Brain, GraduationCap, Lightbulb, Code } from "lucide-react";
import techSobre from "@/assets/tech-sobre.jpg";

const expertises = [
  {
    icon: Monitor,
    label: "Plataformas Personalizadas",
    description: "Desenvolvimento de plataformas digitais adaptadas às necessidades de instituições e projetos educacionais, reunindo recursos de aprendizagem, gestão e acompanhamento em um único ambiente."
  },
  {
    icon: Globe,
    label: "Inclusão Digital",
    description: "Soluções que ampliam o acesso à tecnologia e ao conhecimento, promovendo autonomia digital, acessibilidade e oportunidades de aprendizagem para diferentes públicos."
  },
  {
    icon: Brain,
    label: "Inteligência Artificial",
    description: "Aplicação de inteligência artificial para apoiar o ensino, a aprendizagem e a gestão, automatizando processos e oferecendo experiências educacionais mais inteligentes e personalizadas."
  },
  {
    icon: Code,
    label: "Softwares",
    description: "Criação de sistemas e aplicações sob medida para atender demandas específicas, otimizar processos e conectar tecnologia às necessidades de cada organização."
  },
  {
    icon: GraduationCap,
    label: "Cursos e Capacitações",
    description: "Desenvolvimento e oferta de formações voltadas ao aprimoramento de competências digitais, profissionais e tecnológicas, valorizando a aprendizagem prática e contínua."
  },
  {
    icon: Lightbulb,
    label: "Consultorias",
    description: "Orientação estratégica para instituições e organizações na identificação de necessidades, planejamento de soluções tecnológicas e implementação de melhorias."
  },
];

export default function SobrePage() {
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});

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
              <div
                className="
                  max-h-[480px]
                  overflow-y-auto
                  pr-4
                  overscroll-contain
                  scroll-smooth
                  [&::-webkit-scrollbar]:w-[5px]
                  [&::-webkit-scrollbar-track]:bg-[rgba(0,51,96,0.45)]
                  [&::-webkit-scrollbar-track]:rounded-full
                  [&::-webkit-scrollbar-thumb]:bg-[rgba(0,191,99,0.55)]
                  [&::-webkit-scrollbar-thumb]:rounded-full
                  [&::-webkit-scrollbar-thumb]:border
                  [&::-webkit-scrollbar-thumb]:border-[rgba(0,191,99,0.15)]
                  [&::-webkit-scrollbar-thumb:hover]:bg-[#00BF63]
                "
                style={{
                  scrollbarWidth: "thin",
                  scrollbarColor: "rgba(0,191,99,0.55) rgba(0,51,96,0.45)"
                }}
              >
                <p className="text-muted-foreground text-lg leading-relaxed mb-6 text-justify">
                  Acreditamos que a educação é uma das principais forças capazes de transformar pessoas, construir oportunidades e impulsionar o desenvolvimento da sociedade. Também acreditamos que a tecnologia, quando utilizada de maneira estratégica e alinhada às necessidades humanas, pode ampliar significativamente esse potencial.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-8 text-justify">
                  Foi a partir dessa visão que nasceu a <strong>Inside Educ</strong>: com o propósito de aproximar educação, tecnologia e inovação, desenvolvendo soluções capazes de transformar ideias em experiências, desafios em oportunidades e processos tradicionais em novas possibilidades.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-8 text-justify">
                  Nossa trajetória é fundamentada na compreensão de que a transformação digital na educação vai muito além da utilização de ferramentas tecnológicas. Ela envolve repensar processos, criar experiências, desenvolver soluções inteligentes e construir ambientes que favoreçam o conhecimento, a criatividade e a aprendizagem contínua.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-8 text-justify">
                  Por isso, atuamos no desenvolvimento de soluções tecnológicas educacionais, sistemas, plataformas digitais, aplicativos, inteligência artificial e recursos interativos. Buscamos compreender as necessidades de cada contexto para criar soluções que façam sentido, agreguem valor e contribuam para a evolução de instituições, profissionais e estudantes.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-8 text-justify">
                  A Inside Educ acredita em uma tecnologia que aproxima, simplifica, conecta e transforma. Uma tecnologia que não substitui o potencial humano, mas o potencializa, oferecendo novas ferramentas para ensinar, aprender, compartilhar conhecimento e construir o futuro.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-8 text-justify">
                  Mais do que desenvolver produtos e serviços, buscamos estabelecer conexões entre conhecimento e inovação, transformando necessidades reais em soluções digitais capazes de gerar impacto.
                </p>

                <p className="text-muted-foreground leading-relaxed mb-8 text-justify">
                  <strong>Somos a Inside Educ. Tecnologia que conecta conhecimento, inovação que transforma a educação.</strong>
                </p>
              </div>
              {/* Tech tags */}
            </AnimatedSection>

            {/* Grid de Cards interativos */}
            <AnimatedSection delay={0.2} className="h-full">
              <div className="grid grid-cols-2 gap-3 sm:gap-4 auto-rows-[170px] h-full">
                {expertises.map((item) => {
                  const Icon = item.icon;
                  const isFlipped = !!flippedCards[item.label];

                  return (
                    <div key={item.label} className="h-full min-w-0">
                      <button
                        type="button"
                        aria-label={`${isFlipped ? "Voltar ao título" : "Ver detalhes de"} ${item.label}`}
                        aria-pressed={isFlipped}
                        onClick={() =>
                          setFlippedCards((current) => ({
                            ...current,
                            [item.label]: !current[item.label],
                          }))
                        }
                        className="w-full h-full text-left rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00BF63] focus-visible:ring-offset-2 focus-visible:ring-offset-[#003360]"
                        style={{ perspective: "1000px" }}
                      >
                        <div
                          className="relative w-full h-full transition-transform duration-500"
                          style={{
                            transformStyle: "preserve-3d",
                            transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                          }}
                        >
                          {/* Frente do card */}
                          <div
                            className="absolute inset-0 rounded-2xl border border-primary/25 bg-[#003360]/80 px-3 py-4 sm:px-5 flex flex-col items-center justify-center text-center shadow-[0_4px_18px_rgba(0,0,0,0.12)] transition-colors duration-300 hover:border-primary/60 hover:bg-[#003360]"
                            style={{ backfaceVisibility: "hidden" }}
                          >
                            <Icon className="w-7 h-7 sm:w-8 sm:h-8 text-primary mb-3 flex-shrink-0" />

                            <span className="text-xs sm:text-sm font-heading font-bold text-foreground leading-snug">
                              {item.label}
                            </span>

                            <span className="text-[10px] text-primary/70 mt-3">
                              Clique para conhecer
                            </span>
                          </div>

                          {/* Verso do card */}
                          <div
                            className="absolute inset-0 rounded-2xl border border-primary/40 bg-[#003360] px-3 py-4 sm:px-4 flex flex-col items-center justify-center text-center shadow-[inset_0_0_24px_rgba(0,191,99,0.08)]"
                            style={{
                              backfaceVisibility: "hidden",
                              transform: "rotateY(180deg)",
                            }}
                          >
                            <h3 className="text-xs sm:text-sm font-heading font-bold text-primary mb-2">
                              {item.label}
                            </h3>

                            <p className="text-[10px] sm:text-xs text-muted-foreground leading-relaxed text-justify">
                              {item.description}
                            </p>

                            <span className="text-[9px] text-primary/70 mt-2 flex-shrink-0">
                              Clique para voltar
                            </span>
                          </div>
                        </div>
                      </button>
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
