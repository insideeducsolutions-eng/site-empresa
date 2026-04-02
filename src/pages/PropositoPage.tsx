import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import HolographicCard from "@/components/HolographicCard";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Rocket, Heart, Eye } from "lucide-react";
import techProposito from "@/assets/tech-proposito.jpg";

const values = [
  { icon: Rocket, title: "Missão", text: "Democratizar o acesso à educação tecnológica de qualidade, capacitando indivíduos e organizações para o futuro digital." },
  { icon: Eye, title: "Visão", text: "Ser referência global em soluções educacionais que integram tecnologia, inovação e impacto social." },
  { icon: Heart, title: "Valores", text: "Inovação contínua, excelência educacional, inclusão, colaboração e compromisso com resultados transformadores." },
];

export default function PropositoPage() {
  return (
    <PageLayout>
      <section className="min-h-screen py-28 px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          {/* Hero */}
          <AnimatedSection>
            <div className="relative rounded-3xl overflow-hidden mb-20 group">
              <img src={techProposito} alt="Propósito da Inside Educ" loading="lazy" width={800} height={600} className="w-full h-64 sm:h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 font-mono">
                  // PROPÓSITO
                </span>
                <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                  Nosso <span className="text-primary text-glow">Propósito</span>
                </h1>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <AnimatedSection key={v.title} delay={i * 0.15}>
                  <HolographicCard>
                    <div className="p-8">
                      <div className="w-14 h-14 rounded-xl gradient-green flex items-center justify-center mb-6 group-hover:box-glow transition-all duration-500">
                        <Icon className="w-7 h-7 text-foreground" />
                      </div>
                      <h3 className="text-xl font-heading font-bold mb-3">{v.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{v.text}</p>
                      {/* Decorative line */}
                      <div className="mt-6 h-px bg-gradient-to-r from-primary/30 to-transparent" />
                      <div className="mt-2 text-[10px] font-mono text-primary/40 uppercase">module_{i + 1}.loaded</div>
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
