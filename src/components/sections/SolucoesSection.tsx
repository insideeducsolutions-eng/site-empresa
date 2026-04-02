import AnimatedSection from "../AnimatedSection";
import { Monitor, BookOpen, Code, Brain, BarChart3, Shield } from "lucide-react";

const solutions = [
  { icon: Monitor, title: "Plataformas EAD", desc: "Ambientes virtuais de aprendizado personalizados e escaláveis." },
  { icon: BookOpen, title: "Conteúdo Digital", desc: "Produção de materiais interativos e gamificados." },
  { icon: Code, title: "Desenvolvimento", desc: "Sistemas educacionais sob medida para sua instituição." },
  { icon: Brain, title: "IA na Educação", desc: "Soluções com inteligência artificial para aprendizado adaptativo." },
  { icon: BarChart3, title: "Analytics", desc: "Dashboards e métricas para acompanhar a evolução dos alunos." },
  { icon: Shield, title: "Consultoria", desc: "Planejamento estratégico para transformação digital educacional." },
];

export default function SolucoesSection() {
  return (
    <section id="solucoes" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">O que fazemos</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-12">
            Nossas <span className="text-primary text-glow">Soluções</span>
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s, i) => {
            const Icon = s.icon;
            return (
              <AnimatedSection key={s.title} delay={i * 0.1}>
                <div className="gradient-card rounded-xl p-6 h-full transition-all duration-300 hover:scale-105 hover:box-glow group cursor-pointer">
                  <Icon className="w-8 h-8 text-primary mb-4 transition-all group-hover:text-glow" />
                  <h3 className="text-lg font-heading font-semibold mb-2">{s.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
