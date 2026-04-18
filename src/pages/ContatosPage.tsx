import { useState, useEffect } from "react";
import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Mail as MailIcon, CalendarDays, ArrowRight, Terminal, Instagram, Linkedin, Lightbulb } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// SVG Oficial do WhatsApp
const WhatsappIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);

export default function ContatosPage() {
  const navigate = useNavigate();
  
  const [appPhase, setAppPhase] = useState<"loading" | "ready">("loading");

  const [activeId, setActiveId] = useState<string | null>(null);
  const [terminalLog, setTerminalLog] = useState('"Aguardando interação do usuário..."');

  useEffect(() => {
    const readyTimer = setTimeout(() => {
      if (appPhase !== "ready") setAppPhase("ready");
    }, 6000);

    return () => clearTimeout(readyTimer);
  }, [appPhase]);

  const handleInteraction = (id: string, logMessage: string, actionFn: () => void) => {
    if (appPhase !== "ready") setAppPhase("ready");

    if (activeId) return; 
    setActiveId(id);
    setTerminalLog(`"${logMessage}"`);
    setTimeout(() => {
      actionFn();
      setTimeout(() => {
        setActiveId(null);
        setTerminalLog('"Aguardando interação do usuário..."');
      }, 1500);
    }, 800);
  };

  const contactActions = [
    {
      id: "whatsapp",
      icon: WhatsappIcon,
      title: "WhatsApp",
      subtitle: "Resposta rápida para dúvidas pontuais.",
      log: "Direcionando para o WhatsApp...",
      action: () => window.open("https://wa.me/5584999917871", "_blank"),
      defaultGlow: "group-hover:shadow-[0_0_30px_-5px_rgba(34,197,94,0.3)] hover:border-green-500/50",
      defaultIconColor: "text-green-500",
    },
    {
      id: "portal",
      icon: CalendarDays,
      title: "Página de Agendamentos e Reuniões",
      subtitle: "Acesse formulários e agende reuniões.",
      log: "Abrindo a Página Agendamentos e Reuniões...",
      action: () => navigate("/falar-conosco"),
      defaultGlow: "group-hover:box-glow-strong hover:border-primary/50",
      defaultIconColor: "text-primary",
    },
    {
      id: "email",
      icon: MailIcon,
      title: "E-mail Corporativo",
      subtitle: "Para propostas e parcerias detalhadas.",
      log: "Preparando cliente de e-mail...",
      action: () => window.location.href = "mailto:insideeduc.solutions@gmail.com",
      defaultGlow: "group-hover:box-glow hover:border-primary/40",
      defaultIconColor: "text-primary",
    },
    {
      id: "instagram",
      icon: Instagram,
      title: "Instagram",
      subtitle: "Bastidores, novidades e inovações.",
      log: "Direcionando para o Instagram...",
      action: () => window.open("https://instagram.com/insideeduc", "_blank"),
      defaultGlow: "group-hover:shadow-[0_0_30px_-5px_rgba(236,72,153,0.3)] hover:border-pink-500/50",
      defaultIconColor: "text-pink-500",
    },
    {
      id: "linkedin",
      icon: Linkedin,
      title: "LinkedIn",
      subtitle: "Nossa rede profissional e carreira.",
      log: "Direcionando para o LinkedIn...",
      action: () => window.open("https://linkedin.com/company/insideeduc", "_blank"),
      defaultGlow: "group-hover:shadow-[0_0_30px_-5px_rgba(59,130,246,0.3)] hover:border-blue-500/50",
      defaultIconColor: "text-blue-500",
    }
  ];

  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden bg-background">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Cabeçalho */}
          <AnimatedSection>
            <div className="mb-12">
             
              <h1 className="text-4xl sm:text-6xl font-heading font-bold mb-6">
                Vamos construir o <br />
                <span className="text-primary text-glow">futuro juntos</span>
              </h1>
              <p className="text-muted-foreground text-lg max-w-xl">
                Escolha o canal de sua preferência. Nossa equipe está pronta para integrar soluções tecnológicas à sua instituição
              </p>
            </div>
          </AnimatedSection>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-stretch">
            
            <div className="lg:col-span-7 flex flex-col gap-3">
              {contactActions.map((item, index) => {
                const Icon = item.icon;
                const isClicked = activeId === item.id;
                
                const buttonClasses = isClicked
                  ? "border-green-500 bg-green-500/10 shadow-[0_0_30px_-5px_rgba(34,197,94,0.5)] scale-[0.98]"
                  : `border-border/50 bg-muted/10 hover:bg-muted/20 ${item.defaultGlow}`;

                const iconWrapperClasses = isClicked
                  ? "bg-green-500 border-green-500 scale-110"
                  : "bg-background border-border/50 group-hover:scale-110";

                const iconClasses = isClicked 
                  ? "text-background" 
                  : item.defaultIconColor;

                const arrowWrapperClasses = isClicked
                  ? "bg-green-500 border-green-500"
                  : "bg-background border-border/50 group-hover:bg-foreground group-hover:border-foreground";

                const arrowClasses = isClicked
                  ? "text-background"
                  : "text-muted-foreground group-hover:text-background";

                return (
                  <AnimatedSection key={item.id} delay={0.1 * index}>
                    <button
                      onClick={() => handleInteraction(item.id, item.log, item.action)}
                      className={`group w-full flex items-center justify-between p-4 sm:p-5 rounded-2xl border transition-all duration-300 text-left cursor-pointer ${buttonClasses}`}
                    >
                      <div className="flex items-center gap-5">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 shadow-sm ${iconWrapperClasses}`}>
                          <Icon className={`w-5 h-5 transition-colors duration-300 ${iconClasses}`} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold font-heading mb-0.5 text-foreground">{item.title}</h3>
                          <p className="text-xs text-muted-foreground">{item.subtitle}</p>
                        </div>
                      </div>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors duration-300 ml-4 hidden sm:flex ${arrowWrapperClasses}`}>
                        <ArrowRight className={`w-4 h-4 transition-colors ${arrowClasses}`} />
                      </div>
                    </button>
                  </AnimatedSection>
                );
              })}
            </div>

            <div className="lg:col-span-5 h-full min-h-[550px] flex items-center justify-center relative">
              <AnimatePresence mode="wait">
                
                {appPhase === "loading" ? (
                  <motion.div 
                    key="computer"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center w-full"
                  >
                    {/* Estrutura do Monitor */}
                    <div className="w-full h-full min-h-[480px] bg-muted/20 border-[12px] border-muted/50 rounded-2xl shadow-2xl relative overflow-hidden flex flex-col items-center p-1 box-glow aspect-[4/3]">
                      
                      {/* Área da Tela Branca */}
                      <div className="w-full h-full bg-white rounded-lg flex flex-col items-center justify-center p-8 text-black overflow-hidden relative">
                        {/* Barra superior falsa de janela */}
                        <div className="absolute top-0 inset-x-0 h-6 bg-muted/10 border-b border-border/10 flex items-center px-2 gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-border/40" />
                            <div className="w-2 h-2 rounded-full bg-border/40" />
                            <div className="w-2 h-2 rounded-full bg-border/40" />
                        </div>

                        <motion.div 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ duration: 0.8 }}
                          className="flex flex-col items-center text-center mt-4"
                        >
                          <div className="flex flex-col items-center mb-10">
                            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-6 box-glow text-primary">
                              <Lightbulb size={40} />
                            </div>
                            <h2 className="text-3xl font-heading font-bold">Inside Educ</h2>
                            <p className="text-[11px] font-mono text-primary mt-1.5 tracking-[0.3em] uppercase">Soluções Educacionais</p>
                          </div>

                          <div className="space-y-3 max-w-xs mx-auto">
                            <p className="text-xl font-medium leading-relaxed text-black/90">
                              Bem-vindo aos nossos canais de comunicação!
                            </p>
                            <p className="text-sm text-muted-foreground">
                              É um prazer tê-lo conosco.
                            </p>
                          </div>

                          <div className="mt-14 flex justify-center gap-2.5">
                            {[0, 1, 2].map((i) => (
                              <motion.div 
                                key={i}
                                animate={{ opacity: [0.3, 1, 0.3] }} 
                                transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }} 
                                className="w-2.5 h-2.5 rounded-full bg-primary" 
                              />
                            ))}
                          </div>
                        </motion.div>
                      </div>
                    </div>

                    <button 
                      onClick={() => setAppPhase("ready")}
                      className="mt-6 text-[10px] font-mono text-muted-foreground hover:text-primary transition-colors flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border/50 bg-muted/10 hover:bg-muted/30 opacity-70 hover:opacity-100"
                    >
                      Pular boas-vindas <ArrowRight className="w-3 h-3" />
                    </button>
                  </motion.div>

                ) : (

                  <motion.div 
                    key="terminal"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="h-full w-full"
                  >
                    <div className="gradient-card border border-border/50 rounded-2xl overflow-hidden shadow-2xl h-full min-h-[500px] flex flex-col">
                      <div className="bg-muted/30 px-4 py-3 flex items-center border-b border-border/50">
                        <div className="flex gap-2">
                          <div className="w-3 h-3 rounded-full bg-destructive/60" />
                          <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                          <div className="w-3 h-3 rounded-full bg-green-500/60" />
                        </div>
                       
                      </div>
                      
                      <div className="p-6 sm:p-8 font-mono text-xs sm:text-sm leading-loose overflow-x-auto bg-[#0a0a0a] flex-1">
                        <motion.div 
                          initial={{ opacity: 0 }} 
                          animate={{ opacity: 1 }} 
                          transition={{ delay: 0.2, duration: 0.5 }}
                        >
                          <div className="text-muted-foreground mb-2">
                            <span className="text-pink-500 font-bold">export const</span> <span className="text-blue-400">companyInfo</span> = {'{'}
                          </div>
                          
                          <div className="pl-4 space-y-1">
                            <div>
                              <span className="text-foreground/70">name:</span> <span className="text-green-400">"Inside Educ"</span>,
                            </div>
                            <div>
                              <span className="text-foreground/70">email:</span> <span className="text-green-400">"insideeduc.solutions@gmail.com"</span>,
                            </div>
                            <div>
                              <span className="text-foreground/70">status:</span> <span className="text-green-400">"Online"</span>,
                            </div>
                            
                            <div className="pt-2">
                              <span className="text-foreground/70">systemLog:</span>{" "}
                              <AnimatePresence mode="wait">
                                <motion.span
                                  key={terminalLog}
                                  initial={{ opacity: 0, y: -5 }}
                                  animate={{ opacity: 1, y: 0 }}
                                  exit={{ opacity: 0, y: 5 }}
                                  transition={{ duration: 0.2 }}
                                  className={activeId ? "text-yellow-400 font-bold" : "text-green-400"}
                                >
                                  {terminalLog}
                                </motion.span>
                              </AnimatePresence>,
                            </div>

                            <div className="pt-2">
                              <span className="text-foreground/70">location:</span> {'{'}
                              <div className="pl-4">
                                <span className="text-foreground/70">city:</span> <span className="text-green-400">"Natal"</span>,
                                <br />
                                <span className="text-foreground/70">state:</span> <span className="text-green-400">"RN"</span>,
                              </div>
                              {'}'},
                            </div>
                          </div>
                          
                          <div className="text-muted-foreground mt-2">{'};'}</div>
                          
                          <motion.div 
                            animate={{ opacity: [1, 0] }} 
                            transition={{ repeat: Infinity, duration: 0.8 }}
                            className="w-2 h-4 bg-primary inline-block mt-4"
                          />
                        </motion.div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </div>
      </section>
    </PageLayout>
  );
}