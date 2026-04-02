import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const projects = [
  { title: "EduPlatform 360", tag: "Plataforma EAD", desc: "Sistema completo de ensino a distância com gamificação e IA adaptativa para rede de ensino com 5.000+ alunos.", featured: true },
  { title: "SmartClass Hub", tag: "Sala Inteligente", desc: "Integração IoT em salas de aula com análise em tempo real do engajamento dos estudantes.", featured: false },
  { title: "CodeJunior", tag: "Programação", desc: "Plataforma de ensino de programação para jovens de 10 a 17 anos com projetos práticos e gamificação.", featured: false },
  { title: "EduMetrics", tag: "Analytics", desc: "Dashboard inteligente para gestores educacionais com métricas de performance e predição de resultados.", featured: true },
];

export default function ProjetosSection() {
  return (
    <section id="projetos" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
              Portfólio
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold mb-4">
              Nossos <span className="text-primary text-glow">Projetos</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Cases reais de transformação educacional através da tecnologia.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <AnimatedSection key={p.title} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`group relative gradient-card rounded-2xl overflow-hidden h-full border border-border/50 hover:border-primary/30 transition-all duration-500 ${p.featured ? 'ring-1 ring-primary/10' : ''}`}
              >
                {/* Top accent line */}
                <div className="h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                
                <div className="p-8">
                  <div className="flex items-start justify-between mb-5">
                    <span className="text-[10px] font-bold text-primary uppercase tracking-[0.15em] px-3 py-1.5 rounded-full border border-primary/30 bg-primary/10">
                      {p.tag}
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:text-primary transition-all duration-300" />
                  </div>
                  <h3 className="text-xl font-heading font-bold mb-3 group-hover:text-primary transition-colors duration-300">{p.title}</h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">{p.desc}</p>
                  
                  {/* Bottom decoration */}
                  <div className="mt-6 flex items-center gap-2">
                    <div className="h-px flex-1 bg-gradient-to-r from-primary/20 to-transparent" />
                    <ExternalLink className="w-4 h-4 text-primary/40 group-hover:text-primary transition-colors" />
                  </div>
                </div>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
