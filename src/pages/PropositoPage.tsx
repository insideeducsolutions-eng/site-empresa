import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Rocket, Heart, Eye, ChevronRight, Lightbulb } from "lucide-react";
import techProposito from "@/assets/tech-proposito.jpg";

const values = [
  {
    icon: Rocket,
    title: "Missão",
    text: "Democratizar o acesso à educação tecnológica de qualidade, capacitando indivíduos e organizações para o futuro digital.",
    expandedText: "Acreditamos que o acesso à inovação não deve ter limites de idade. Desde o ensino de inteligência artificial e o uso de ferramentas digitais para a terceira idade, até a formação de novos desenvolvedores, nossa meta é garantir que todas as gerações estejam equipadas para prosperar na economia digital.",
  },
  {
    icon: Eye,
    title: "Visão",
    text: "Ser referência global em soluções educacionais que integram tecnologia, inovação e impacto social.",
    expandedText: "Enxergamos a tecnologia como o motor do impacto social tangível. Queremos ser a ponte que transforma conhecimento em soluções vitais — seja criando plataformas web de alta performance ou aplicando visão computacional em aplicativos móveis voltados para a saúde e o bem-estar da sociedade.",
  },
  {
    icon: Heart,
    title: "Valores",
    text: "Inovação contínua, excelência educacional, inclusão, colaboração e compromisso com resultados transformadores.",
    expandedText: "Nossa fundação é a sustentabilidade técnica e econômica. Valorizamos a clareza e as boas práticas, pois sabemos que código limpo e arquiteturas legíveis evitam desperdício de recursos, aceleram o lançamento de novas funcionalidades e garantem que os projetos escalem com eficiência.",
  },
];

export default function PropositoPage() {
  const [flipped, setFlipped] = useState<number | null>(null);

  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden bg-background">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Hero */}
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden mb-20 group">
              <img src={techProposito} alt="Propósito da Inside Educ" loading="lazy" width={800} height={600} className="w-full h-64 sm:h-80 object-cover opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                  Nosso <span className="text-primary text-glow">Propósito</span>
                </h1>
              </div>
            </div>
          </AnimatedSection>

          {/* Cards Interativos com Liquid Glass real */}
          <div className="grid md:grid-cols-3 gap-8 items-start mb-24">
            {values.map((v, i) => {
              const Icon = v.icon;
              const isFlipped = flipped === i;
              return (
                <AnimatedSection key={v.title} delay={i * 0.15}>
                  <motion.div
                    initial={false}
                    animate={{ height: isFlipped ? 440 : 320 }}
                    transition={{ type: "spring", stiffness: 260, damping: 30 }}
                    className="relative cursor-pointer [perspective:1000px] w-full group"
                    onClick={() => setFlipped(isFlipped ? null : i)}
                  >
                    <motion.div
                      animate={{ rotateY: isFlipped ? 180 : 0 }}
                      transition={{ type: "spring", stiffness: 260, damping: 30 }}
                      className="relative w-full h-full [transform-style:preserve-3d]"
                    >
                      {/* FRONT DO CARD */}
                      <div className="absolute inset-0 [backface-visibility:hidden] rounded-2xl overflow-hidden bg-background border border-border/50 group-hover:border-primary/40 transition-colors duration-500 shadow-xl">
                        
                        {/* 1. CAMADA LÍQUIDA (Surgem no hover e se movem continuamente) */}
                        <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-1000 overflow-hidden pointer-events-none">
                          <motion.div
                            animate={{ x: [0, 80, 0], y: [0, -50, 0], scale: [1, 1.3, 1] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -top-10 -left-10 w-64 h-64 bg-primary/30 rounded-full blur-[60px]"
                          />
                          <motion.div
                            animate={{ x: [0, -60, 0], y: [0, 80, 0], scale: [1, 1.4, 1] }}
                            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute top-20 right-0 w-56 h-56 bg-emerald-500/20 rounded-full blur-[60px]"
                          />
                          <motion.div
                            animate={{ x: [60, -40, 60], y: [80, 0, 80], scale: [1.2, 0.8, 1.2] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                            className="absolute -bottom-10 left-10 w-60 h-60 bg-amber-500/20 rounded-full blur-[60px]"
                          />
                        </div>

                        {/* 2. CAMADA DE VIDRO FOSCO */}
                        <div className="absolute inset-0 z-10 bg-background/40 backdrop-blur-[40px] pointer-events-none" />

                        {/* 3. CONTEÚDO DO CARD */}
                        <div className="relative z-20 h-full p-8 flex flex-col">
                          <div className="flex items-center justify-end mb-2">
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
                            
                            {/* Efeito natural de "Gota D'água" (Ripple) para indicar interação */}
                            <div className="relative flex items-center justify-center w-6 h-6 opacity-40 group-hover:opacity-100 transition-opacity duration-500">
                              <motion.div 
                                animate={{ scale: [1, 3], opacity: [0.5, 0] }} 
                                transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }} 
                                className="absolute w-2 h-2 rounded-full bg-primary" 
                              />
                              <motion.div 
                                animate={{ scale: [1, 2], opacity: [0.5, 0] }} 
                                transition={{ duration: 2, repeat: Infinity, ease: "easeOut", delay: 0.5 }} 
                                className="absolute w-2 h-2 rounded-full bg-primary" 
                              />
                              <div className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
                            </div>
                          </div>
                          
                          <h3 className="text-xl font-heading font-bold mb-3">{v.title}</h3>
                          <p className="text-muted-foreground leading-relaxed flex-1 text-sm">{v.text}</p>
                        </div>
                      </div>

                      {/* BACK DO CARD (Expandido) */}
                      <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-2xl overflow-hidden">
                        <div className="h-full bg-gradient-to-br from-primary/10 via-background to-primary/5 border border-primary/40 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center box-glow bg-background">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={isFlipped ? { scale: 1 } : { scale: 0 }}
                            transition={{ delay: 0.15, type: "spring" }}
                            className="w-12 h-12 rounded-xl gradient-green flex items-center justify-center mb-4 box-glow flex-shrink-0"
                          >
                            <Icon className="w-6 h-6 text-foreground" />
                          </motion.div>
                          <h3 className="text-xl font-heading font-bold mb-3 text-primary text-glow flex-shrink-0">{v.title}</h3>
                          
                          <div className="flex-1 flex items-center">
                            <p className="text-foreground/90 leading-relaxed text-sm">
                              {v.expandedText}
                            </p>
                          </div>

                          <div className="mt-4 pt-4 border-t border-primary/20 w-full text-[10px] font-mono text-primary/60 flex-shrink-0 flex items-center justify-center gap-1.5 hover:text-primary transition-colors">
                            <ChevronRight className="w-3 h-3 rotate-180" /> Fechar
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </AnimatedSection>
              );
            })}
          </div>

          {/* Seção Motivacional */}
          <AnimatedSection delay={0.6}>
            <div className="relative rounded-3xl gradient-card border border-border/50 p-8 sm:p-12 lg:p-16 overflow-hidden group">
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] -mr-40 -mt-40 transition-all duration-700 group-hover:bg-primary/10 pointer-events-none" />
              
              <div className="relative z-10 flex flex-col md:flex-row items-center gap-8 lg:gap-12 text-center md:text-left">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0 box-glow group-hover:scale-105 transition-transform duration-500">
                  <Lightbulb className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
                </div>

                <div>
                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-heading font-bold mb-4">
                    Inovação, Impacto e <span className="text-primary text-glow">Sustentabilidade</span>
                  </h2>
                  <p className="text-muted-foreground leading-relaxed sm:text-lg">
                    A educação tecnológica vai muito além da teoria; é a ferramenta de inclusão mais poderosa da nossa era. Seja ensinando o domínio de novas ferramentas digitais para construir autonomia, ou desenvolvendo arquiteturas sólidas que não desperdiçam o tempo e os recursos de quem constrói o futuro. Nosso compromisso é provar que a inovação não tem barreiras e que o aprendizado contínuo é o que transforma código em impacto real.
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>

        </div>
      </section>
    </PageLayout>
  );
}