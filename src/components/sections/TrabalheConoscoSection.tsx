import AnimatedSection from "../AnimatedSection";
import { Sparkles, ArrowRight } from "lucide-react";

export default function TrabalheConoscoSection() {
  return (
    <section id="trabalhe-conosco" className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <AnimatedSection>
          <div className="gradient-card rounded-2xl p-12 box-glow">
            <Sparkles className="w-12 h-12 text-primary mx-auto mb-6" />
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">Carreiras</span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-6">
              Trabalhe <span className="text-primary text-glow">Conosco</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-xl mx-auto">
              Estamos sempre buscando pessoas apaixonadas por educação e tecnologia. 
              Junte-se ao time que está transformando o futuro do aprendizado.
            </p>
            <a
              href="mailto:carreiras@insideeduc.com.br"
              className="group inline-flex items-center gap-2 px-8 py-4 rounded-lg gradient-green font-semibold text-foreground transition-all duration-300 hover:scale-105 box-glow hover:box-glow-strong"
            >
              Envie seu currículo
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
