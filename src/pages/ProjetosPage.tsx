import AnimatedSection from "@/components/AnimatedSection";
import HolographicCard from "@/components/HolographicCard";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { ExternalLink } from "lucide-react";
import techProjetos from "@/assets/tech-projetos.jpg";

const projects = [
  { title: "EduPlatform 360", tag: "Plataforma EAD", desc: "Sistema completo de ensino a distância com gamificação e IA adaptativa para rede de ensino com 5.000+ alunos.", progress: 100 },
  { title: "SmartClass Hub", tag: "Sala Inteligente", desc: "Integração IoT em salas de aula com análise em tempo real do engajamento dos estudantes.", progress: 85 },
  { title: "CodeJunior", tag: "Programação", desc: "Plataforma de ensino de programação para jovens de 10 a 17 anos com projetos práticos e gamificação.", progress: 100 },
  { title: "EduMetrics", tag: "Analytics", desc: "Dashboard inteligente para gestores educacionais com métricas de performance e predição de resultados.", progress: 70 },
];

export default function ProjetosPage() {
  return (
    <PageLayout>
      <section className="min-h-screen py-20 lg:py-24 px-4 sm:px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden mb-20 group">
              <img src={techProjetos} alt="Projetos tecnológicos" loading="lazy" width={800} height={600} className="w-full h-64 sm:h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 font-mono">
                  // PORTFÓLIO
                </span>
                <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                  Nossos <span className="text-primary text-glow">Projetos</span>
                </h1>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((p, i) => (
              <AnimatedSection key={p.title} delay={i * 0.12}>
                <HolographicCard>
                  <div className="p-8">
                    <div className="flex items-start justify-between mb-5">
                      <span className="text-[10px] font-bold font-mono text-primary uppercase tracking-[0.15em] px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10">
                        {p.tag}
                      </span>
                      <ExternalLink className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-300" />
                    </div>
                    <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors duration-300">{p.title}</h3>
                    <p className="text-muted-foreground leading-relaxed text-sm mb-6">{p.desc}</p>
                    
                    {/* Progress bar */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
                        <span>PROGRESSO</span>
                        <span className="text-primary">{p.progress}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted/30 overflow-hidden">
                        <div 
                          className="h-full rounded-full gradient-green box-glow transition-all duration-1000"
                          style={{ width: `${p.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </HolographicCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
