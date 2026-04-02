import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import HolographicCard from "@/components/HolographicCard";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Monitor, BookOpen, Code, Brain, BarChart3, Shield, ArrowRight } from "lucide-react";
import techSolucoes from "@/assets/tech-solucoes.jpg";

const solutions = [
  { icon: Monitor, title: "Plataformas EAD", desc: "Ambientes virtuais de aprendizado personalizados, escaláveis e com gamificação integrada.", status: "ACTIVE" },
  { icon: BookOpen, title: "Conteúdo Digital", desc: "Produção de materiais interativos, vídeos e cursos gamificados de alta qualidade.", status: "ACTIVE" },
  { icon: Code, title: "Desenvolvimento", desc: "Sistemas educacionais sob medida com tecnologia de ponta para sua instituição.", status: "ACTIVE" },
  { icon: Brain, title: "IA na Educação", desc: "Inteligência artificial para aprendizado adaptativo e personalização em escala.", status: "BETA" },
  { icon: BarChart3, title: "Analytics", desc: "Dashboards inteligentes com métricas de performance e predição de resultados.", status: "ACTIVE" },
  { icon: Shield, title: "Consultoria", desc: "Planejamento estratégico completo para transformação digital educacional.", status: "ACTIVE" },
];

export default function SolucoesPage() {
  return (
    <PageLayout>
      <section className="min-h-screen py-28 px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Hero */}
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden mb-20 group">
              <img src={techSolucoes} alt="Soluções tecnológicas" loading="lazy" width={800} height={600} className="w-full h-64 sm:h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 font-mono">
                  // SOLUÇÕES
                </span>
                <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                  Nossas <span className="text-primary text-glow">Soluções</span>
                </h1>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((s, i) => {
              const Icon = s.icon;
              return (
                <AnimatedSection key={s.title} delay={i * 0.08}>
                  <HolographicCard>
                    <div className="p-7">
                      {/* Status indicator */}
                      <div className="flex items-center justify-between mb-5">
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
                      <h3 className="text-lg font-heading font-bold mb-2">{s.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.desc}</p>
                      <div className="flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <span className="font-mono">INICIAR</span> <ArrowRight className="w-3 h-3" />
                      </div>
                    </div>
                  </HolographicCard>
                </AnimatedSection>
              );
            })}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
