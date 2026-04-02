import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { Sparkles, ArrowRight, Zap, Users, Code, Heart } from "lucide-react";

const perks = [
  { icon: Zap, text: "Projetos inovadores" },
  { icon: Users, text: "Equipe colaborativa" },
  { icon: Code, text: "Tecnologia de ponta" },
  { icon: Heart, text: "Impacto social real" },
];

export default function TrabalheConoscoPage() {
  return (
    <PageLayout>
      <section className="min-h-screen py-28 px-6 relative overflow-hidden flex items-center">
        <CircuitLines />

        <div className="relative z-10 max-w-4xl mx-auto w-full">
          <AnimatedSection>
            <div className="relative gradient-card rounded-3xl overflow-hidden border border-border/50">
              <div className="h-1 bg-gradient-to-r from-transparent via-primary to-transparent" />
              
              <div className="p-10 sm:p-16 text-center">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="inline-block mb-6"
                >
                  <Sparkles className="w-14 h-14 text-primary" />
                </motion.div>
                
                <span className="block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 font-mono">// CARREIRAS</span>
                <h1 className="text-3xl sm:text-5xl font-heading font-bold mb-6">
                  Trabalhe <span className="text-primary text-glow">Conosco</span>
                </h1>
                <p className="text-muted-foreground text-lg leading-relaxed mb-10 max-w-xl mx-auto">
                  Estamos sempre buscando pessoas apaixonadas por educação e tecnologia. 
                  Junte-se ao time que está transformando o futuro do aprendizado.
                </p>

                <div className="flex flex-wrap justify-center gap-4 mb-10">
                  {perks.map((perk, i) => {
                    const Icon = perk.icon;
                    return (
                      <motion.div
                        key={perk.text}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 bg-primary/5 text-sm font-mono"
                      >
                        <Icon className="w-4 h-4 text-primary" />
                        <span className="text-muted-foreground">{perk.text}</span>
                      </motion.div>
                    );
                  })}
                </div>

                <a
                  href="mailto:carreiras@insideeduc.com.br"
                  className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-xl gradient-green font-bold text-foreground transition-all duration-300 hover:scale-105 box-glow hover:box-glow-strong overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2 font-mono">
                    ENVIAR_CURRÍCULO
                    <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
}
