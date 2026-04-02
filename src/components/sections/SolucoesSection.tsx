import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";
import { Monitor, BookOpen, Code, Brain, BarChart3, Shield, ArrowRight } from "lucide-react";

const solutions = [
  { icon: Monitor, title: "Plataformas EAD", desc: "Ambientes virtuais de aprendizado personalizados, escaláveis e com gamificação integrada." },
  { icon: BookOpen, title: "Conteúdo Digital", desc: "Produção de materiais interativos, vídeos e cursos gamificados de alta qualidade." },
  { icon: Code, title: "Desenvolvimento", desc: "Sistemas educacionais sob medida com tecnologia de ponta para sua instituição." },
  { icon: Brain, title: "IA na Educação", desc: "Inteligência artificial para aprendizado adaptativo e personalização em escala." },
  { icon: BarChart3, title: "Analytics", desc: "Dashboards inteligentes com métricas de performance e predição de resultados." },
  { icon: Shield, title: "Consultoria", desc: "Planejamento estratégico completo para transformação digital educacional." },
];

export default function SolucoesSection() {
  return (
    <section id="solucoes" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
              O que fazemos
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold mb-4">
              Nossas <span className="text-primary text-glow">Soluções</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Soluções completas que combinam tecnologia, design e pedagogia para resultados extraordinários.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s, i) => {
            const Icon = s.icon;
            return (
              <AnimatedSection key={s.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="group relative gradient-card rounded-2xl p-7 h-full cursor-pointer border border-border/50 hover:border-primary/30 transition-all duration-500"
                >
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 overflow-hidden rounded-tr-2xl">
                    <div className="absolute top-0 right-0 w-px h-12 bg-gradient-to-b from-primary/40 to-transparent group-hover:h-16 transition-all duration-500" />
                    <div className="absolute top-0 right-0 h-px w-12 bg-gradient-to-l from-primary/40 to-transparent group-hover:w-16 transition-all duration-500" />
                  </div>

                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-5 group-hover:bg-primary/20 group-hover:border-primary/40 group-hover:box-glow transition-all duration-500">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-heading font-bold mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">{s.desc}</p>
                  <div className="flex items-center gap-1 text-xs font-semibold text-primary opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    Saiba mais <ArrowRight className="w-3 h-3" />
                  </div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
