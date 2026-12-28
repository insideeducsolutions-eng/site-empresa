import { useState } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import HolographicCard from "@/components/HolographicCard";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import techProjetos from "@/assets/tech-projetos.jpg";

import logoPMRN from "@/assets/policia militar rn.png";
import logoUFRN from "@/assets/UFRN.png";
import logoTJRN from "@/assets/tjrn.png";

const projects = [
  { 
    id: "cptd",
    title: "Projeto CPTD - Curso Prático de Tecnologias Digitais", 
    subtitle: "Polícia Militar do Rio Grande do Norte",
    tag: "CAPACITAÇÃO TECNOLÓGICA NA SEGURANÇA PÚBLICA", 
    desc: "Integração de metodologias ativas e tecnologia para o Curso de Promotores de Polícia Comunitária.", 
    expandedContent: "Neste projeto, a Inside Educ atuou na modernização e facilitação tecnológica do CPTD. Desenvolvemos estratégias de letramento digital e aplicamos ferramentas educacionais inovadoras para otimizar o treinamento do efetivo da PMRN, garantindo que os policiais tenham acesso a recursos modernos para sua formação contínua e atuação junto à comunidade.",
    logoComponent: <img src={logoPMRN} alt="Polícia Militar do RN" className="h-12 w-auto object-contain drop-shadow-md" />
  },
  { 
    id: "Projeto Conecta UFRN!",
    title: "Conecta UFRN!", 
    subtitle: "Universidade Federal do Rio Grande do Norte",
    tag: "INCLUSÃO DIGITAL PARA SERVIDORES DA UNIVERSIDADE FEDERAL DO RN", 
    desc: "Parceria estratégica com o pólo de tecnologia da UFRN para fomentar a inclusão e educação digital.", 
    expandedContent: "O projeto Conecta IMD é uma ponte entre o rigor acadêmico da Universidade Federal do Rio Grande do Norte e a aplicação prática no mercado. A Inside Educ colabora ativamente na estruturação de trilhas de aprendizado, promovendo a integração de novos talentos e democratizando o acesso ao conhecimento tecnológico produzido no Instituto Metrópole Digital.",
    logoComponent: <img src={logoUFRN} alt="UFRN" className="h-10 w-auto object-contain drop-shadow-md" />
  },
  { 
    id: "tjrn",
    title: "Projeto de Inclusão Digital do Tribunal de Justiça do RN", 
    subtitle: "Tribunal de Justiça do Rio Grande do Norte",
    tag: "CAPACITAÇÃO DIGITAL PARA O JUDICIÁRIO", 
    desc: "Iniciativa conjunta para promover o letramento e a inclusão digital através do judiciário.", 
    expandedContent: "Um projeto de forte impacto social desenvolvido em parceria com o TJRN. Nosso foco é capacitar cidadãos e servidores no uso proficiente de ferramentas digitais, reduzindo a exclusão tecnológica e facilitando o acesso da população aos serviços virtuais oferecidos pela justiça do Rio Grande do Norte.",
    logoComponent: <img src={logoTJRN} alt="Tribunal de Justiça do RN" className="h-12 w-auto object-contain drop-shadow-md" />
  },
];

export default function ProjetosPage() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden bg-background">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden mb-20 group border border-border/50 shadow-2xl">
              <img src={techProjetos} alt="Projetos tecnológicos" loading="lazy" width={800} height={600} className="w-full h-64 sm:h-80 object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                  Nossos <span className="text-primary text-glow">Projetos</span>
                </h1>
              </div>
            </div>
          </AnimatedSection>

          <div className="flex flex-col gap-6 max-w-4xl mx-auto">
            {projects.map((p, i) => {
              const isExpanded = expandedId === p.id;

              return (
                <AnimatedSection key={p.id} delay={i * 0.15}>
                  <div 
                    className="cursor-pointer group"
                    onClick={() => toggleExpand(p.id)}
                  >
                    <HolographicCard>
                      <div className="p-6 sm:p-8 transition-colors duration-300 hover:bg-muted/10">
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                          
                          <div className="flex items-center justify-center gap-4 bg-muted/20 p-3 rounded-xl border border-border/50 shrink-0 min-w-[80px] min-h-[60px]">
                            {p.logoComponent}
                          </div>

                          <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                            <span className="text-[10px] font-bold font-mono text-primary uppercase tracking-[0.15em] px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10">
                              {p.tag}
                            </span>
                            <div className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${isExpanded ? 'bg-primary border-primary text-background rotate-180 shadow-[0_0_15px_-3px_rgba(34,197,94,0.4)]' : 'border-border/50 text-muted-foreground group-hover:border-primary group-hover:text-primary'}`}>
                              <ChevronDown className="w-4 h-4" />
                            </div>
                          </div>
                        </div>
                        
                        <h3 className="text-2xl font-heading font-bold mb-1 text-foreground group-hover:text-primary transition-colors duration-300">
                          {p.title}
                        </h3>
                        <h4 className="text-sm font-mono text-muted-foreground mb-4">
                          {p.subtitle}
                        </h4>
                        
                        <p className="text-muted-foreground leading-relaxed text-sm">
                          {p.desc}
                        </p>

                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0, marginTop: 0 }}
                              animate={{ height: "auto", opacity: 1, marginTop: 24 }}
                              exit={{ height: 0, opacity: 0, marginTop: 0 }}
                              transition={{ duration: 0.4, ease: "easeInOut" }}
                              className="overflow-hidden"
                            >
                              <div className="p-5 rounded-2xl bg-muted/20 border border-border/50 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent pointer-events-none" />
                                <div className="relative z-10">
                                  <div className="text-[10px] font-mono text-primary mb-2 flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                                    DETALHES DO PROJETO
                                  </div>
                                  <p className="text-sm leading-relaxed text-foreground/90">
                                    {p.expandedContent}
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                    </HolographicCard>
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