import AnimatedSection from "../AnimatedSection";
import { ExternalLink } from "lucide-react";

const projects = [
  { title: "EduPlatform 360", tag: "Plataforma EAD", desc: "Sistema completo de ensino a distância com gamificação e IA adaptativa para rede de ensino com 5.000+ alunos." },
  { title: "SmartClass Hub", tag: "Sala Inteligente", desc: "Integração IoT em salas de aula com análise em tempo real do engajamento dos estudantes." },
  { title: "CodeJunior", tag: "Programação", desc: "Plataforma de ensino de programação para jovens de 10 a 17 anos com projetos práticos." },
  { title: "EduMetrics", tag: "Analytics", desc: "Dashboard inteligente para gestores educacionais com métricas de performance e predição." },
];

export default function ProjetosSection() {
  return (
    <section id="projetos" className="py-24 px-6 relative">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="relative z-10 max-w-5xl mx-auto">
        <AnimatedSection>
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Portfólio</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-12">
            Nossos <span className="text-primary text-glow">Projetos</span>
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <AnimatedSection key={p.title} delay={i * 0.12}>
              <div className="gradient-card rounded-xl p-8 h-full transition-all duration-300 hover:scale-[1.03] hover:box-glow group">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-xs font-semibold text-primary uppercase tracking-widest px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
                    {p.tag}
                  </span>
                  <ExternalLink className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-heading font-semibold mb-3">{p.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
