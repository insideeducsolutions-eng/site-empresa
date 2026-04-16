import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import HolographicCard from "@/components/HolographicCard";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Monitor, BookOpen, Code, Brain, BarChart3, Shield, ArrowRight, X, CheckCircle2, Lightbulb } from "lucide-react";
import techSolucoes from "@/assets/tech-solucoes.jpg";

// Texto longo de exemplo para forçar o scroll
const textoGenericoLongo = `
  A implementação desta solução envolve uma transformação digital profunda e estruturada. Nosso foco é garantir que a tecnologia atue como um facilitador do processo de ensino-aprendizagem, removendo barreiras operacionais e ampliando as capacidades de professores e alunos. 
  
  Utilizamos metodologias ágeis para mapear a jornada do usuário, identificando gargalos de usabilidade e desenhando interfaces que promovem alto engajamento. Além disso, a segurança da informação é uma prioridade absoluta: todos os dados são criptografados de ponta a ponta e armazenados em servidores de alta disponibilidade, garantindo conformidade com a LGPD e uptime de 99.9%.
  
  O processo de onboarding da nossa plataforma inclui um acompanhamento contínuo da nossa equipe de Customer Success, que treina o corpo docente e os administradores para extraírem o máximo de valor das ferramentas. Acreditamos que a tecnologia só cumpre seu papel quando é abraçada por quem a utiliza diariamente.
  
  Nosso roadmap de evolução do produto é alimentado pelo feedback constante da comunidade acadêmica, garantindo que novas funcionalidades sejam lançadas trimestre a trimestre, sempre alinhadas com as tendências mais recentes de EdTech globais.
`;

const solutions = [
  { 
    icon: Monitor, 
    title: "Plataformas EAD", 
    desc: "Ambientes virtuais de aprendizado personalizados, escaláveis e com gamificação integrada.", 
    longText: textoGenericoLongo,
    status: "ACTIVE",
    features: ["Arquitetura escalável em nuvem", "Motor de gamificação nativo", "Métricas de engajamento em tempo real"]
  },
  { 
    icon: BookOpen, 
    title: "Conteúdo Digital", 
    desc: "Produção de materiais interativos, vídeos e cursos gamificados de alta qualidade.", 
    longText: textoGenericoLongo,
    status: "ACTIVE",
    features: ["Vídeos interativos com ramificação", "Design instrucional focado em retenção", "Material responsivo (Mobile-first)"]
  },
  { 
    icon: Code, 
    title: "Desenvolvimento", 
    desc: "Sistemas educacionais sob medida com tecnologia de ponta para sua instituição.", 
    longText: textoGenericoLongo,
    status: "ACTIVE",
    features: ["Integração via API com ERPs educacionais", "Aplicações de alta performance", "Código limpo e sustentável"]
  },
  { 
    icon: Brain, 
    title: "IA na Educação", 
    desc: "Inteligência artificial para aprendizado adaptativo e personalização em escala.", 
    longText: textoGenericoLongo,
    status: "BETA",
    features: ["Algoritmos de aprendizado adaptativo", "Análise preditiva de evasão escolar", "Tutores virtuais inteligentes"]
  },
  { 
    icon: BarChart3, 
    title: "Analytics", 
    desc: "Dashboards inteligentes com métricas de performance e predição de resultados.", 
    longText: textoGenericoLongo,
    status: "ACTIVE",
    features: ["Dashboards gerenciais customizáveis", "Relatórios automatizados", "Cruzamento de dados acadêmicos e financeiros"]
  },
  { 
    icon: Shield, 
    title: "Consultoria", 
    desc: "Planejamento estratégico completo para transformação digital educacional.", 
    longText: textoGenericoLongo,
    status: "ACTIVE",
    features: ["Mapeamento de maturidade digital", "Desenho de arquitetura de soluções", "Treinamento de corpo docente"]
  },
];

export default function SolucoesPage() {
  const [selectedSolution, setSelectedSolution] = useState<typeof solutions[0] | null>(null);
  
  // Estado e referência para controlar a lógica da lâmpada de scroll
  const [isScrolling, setIsScrolling] = useState(false);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Limpa o timeout caso o modal seja fechado
  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    };
  }, [selectedSolution]);

  const handleScroll = () => {
    setIsScrolling(true);
    
    // Reseta o timer a cada movimento de scroll
    if (scrollTimeoutRef.current) clearTimeout(scrollTimeoutRef.current);
    
    // Apaga a lâmpada 300ms após o scroll parar
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
    }, 300);
  };

  const getWhatsAppLink = (solutionTitle: string) => {
    const phoneNumber = "5584999917871"; 
    const message = `Olá, Inside Educ! Gostaria de implementar a solução de ${solutionTitle}.`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Hero */}
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden mb-20 group">
              <img src={techSolucoes} alt="Soluções tecnológicas" loading="lazy" width={800} height={600} className="w-full h-64 sm:h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                  Nossas <span className="text-primary text-glow">Soluções</span>
                </h1>
              </div>
            </div>
          </AnimatedSection>

          {/* Grid de Cards */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 [&>*]:h-full [&>*>*]:h-full">
            {solutions.map((s, i) => {
              const Icon = s.icon;
              return (
                <AnimatedSection key={s.title} delay={i * 0.08}>
                  <div onClick={() => setSelectedSolution(s)} className="cursor-pointer h-full group">
                    <HolographicCard>
                      <div className="p-7 flex flex-col h-full min-h-[320px]">
                        <div className="flex items-center justify-between mb-5 flex-shrink-0">
                          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 group-hover:box-glow transition-all duration-500">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border ${
                            s.status === "BETA" 
                              ? "text-yellow-400 border-yellow-400/30 bg-yellow-400/10" 
                              : "text-primary border-primary/30 bg-primary/10"
                          }`}>
                            {s.status}
                          </span>
                        </div>
                        
                        <h3 className="text-lg font-heading font-bold mb-2 flex-shrink-0">{s.title}</h3>
                        
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-grow">{s.desc}</p>
                        
                        <div className="flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 mt-auto flex-shrink-0">
                          <span className="font-mono">SAIBA MAIS</span> <ArrowRight className="w-3 h-3" />
                        </div>
                      </div>
                    </HolographicCard>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* Modal Futurista de Detalhes com Scroll e Lâmpada */}
      <AnimatePresence>
        {selectedSolution && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSolution(null)}
              className="absolute inset-0 bg-background/80 backdrop-blur-md cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-2xl z-10"
            >
              <HolographicCard className="!bg-background/95 border-primary/30 box-glow overflow-hidden relative">
                
                {/* Lâmpada Indicadora de Scroll (Fica no canto superior direito do card) */}
                <div className="absolute top-6 right-16 z-30 pointer-events-none flex items-center gap-2">
                  <span className={`text-[10px] font-mono transition-opacity duration-300 ${isScrolling ? 'opacity-100 text-yellow-400' : 'opacity-0'}`}>
                    LENDO...
                  </span>
                  <Lightbulb 
                    className={`w-6 h-6 transition-all duration-300 ${
                      isScrolling 
                        ? 'text-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.9)] scale-110' 
                        : 'text-muted-foreground/30 scale-100'
                    }`} 
                  />
                </div>

                <button 
                  onClick={() => setSelectedSolution(null)}
                  className="absolute top-4 right-4 p-2 text-muted-foreground hover:text-primary transition-colors z-20 bg-background/50 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Container de conteúdo rolável (Scroll) */}
                <div 
                  onScroll={handleScroll}
                  className="p-8 sm:p-10 relative overflow-y-auto max-h-[75vh] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-white/5 [&::-webkit-scrollbar-thumb]:bg-primary/30 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-primary/50 transition-colors pr-4"
                >
                  <div className="absolute top-0 left-0 right-0 h-32 opacity-20 pointer-events-none">
                     <CircuitLines />
                  </div>

                  <div className="relative z-10 flex flex-col gap-6">
                    <div className="flex items-center gap-4 pr-16"> {/* pr-16 para não encostar na lâmpada/fechar */}
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/30 flex items-center justify-center box-glow shrink-0">
                        {selectedSolution.icon && <selectedSolution.icon className="w-8 h-8 text-primary" />}
                      </div>
                      <div>
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border mb-2 inline-block ${
                          selectedSolution.status === "BETA" 
                            ? "text-yellow-400 border-yellow-400/30 bg-yellow-400/10" 
                            : "text-primary border-primary/30 bg-primary/10"
                        }`}>
                          STATUS: {selectedSolution.status}
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-heading font-bold text-glow">
                          {selectedSolution.title}
                        </h2>
                      </div>
                    </div>

                    {/* Descrição Curta Original */}
                    <p className="text-lg text-primary/90 font-medium leading-relaxed">
                      {selectedSolution.desc}
                    </p>

                    <div className="space-y-4 mt-2">
                      <h4 className="text-sm font-mono text-primary uppercase tracking-wider">Principais Recursos</h4>
                      <ul className="grid sm:grid-cols-2 gap-3">
                        {selectedSolution.features?.map((feature, idx) => (
                          <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground bg-white/5 p-3 rounded-lg border border-white/5 hover:border-primary/20 transition-colors">
                            <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Novo Texto Longo para forçar a rolagem */}
                    <div className="mt-4 pt-6 border-t border-white/10">
                      <h4 className="text-sm font-mono text-primary uppercase tracking-wider mb-4">Detalhes da Abordagem</h4>
                      <p className="text-base text-muted-foreground leading-relaxed whitespace-pre-line">
                        {selectedSolution.longText}
                      </p>
                    </div>

                    <a 
                      href={getWhatsAppLink(selectedSolution.title)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 w-full sm:w-auto self-start px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all flex items-center justify-center gap-2 sticky bottom-0 shadow-lg shadow-primary/20"
                    >
                      IMPLEMENTAR SOLUÇÃO <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </HolographicCard>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}