import { motion } from "framer-motion";
import AnimatedSection from "@/components/AnimatedSection";
import HolographicCard from "@/components/HolographicCard";
import CircuitLines from "@/components/CircuitLines";
import PageLayout from "@/components/PageLayout";
import { MapPin, Phone, Mail as MailIcon, Clock, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const info = [
  { icon: MapPin, label: "Endereço", value: "São Paulo, SP - Brasil", code: "LOC_01" },
  { icon: Phone, label: "Telefone", value: "+55 (11) 9999-9999", code: "TEL_01" },
  { icon: MailIcon, label: "Email", value: "contato@insideeduc.com.br", code: "MAIL_01" },
  { icon: Clock, label: "Horário", value: "Seg-Sex: 9h - 18h", code: "TIME_01" },
];

export default function ContatosPage() {
  const navigate = useNavigate();

  return (
    <PageLayout>
      <section className="min-h-screen py-28 px-6 relative overflow-hidden">
        <CircuitLines />

        <div className="relative z-10 max-w-6xl mx-auto">
          <AnimatedSection>
            <div className="text-center mb-16">
              <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 font-mono">
                // CONTATO
              </span>
              <h1 className="text-3xl sm:text-5xl font-heading font-bold">
                Nossos <span className="text-primary text-glow">Contatos</span>
              </h1>
            </div>
          </AnimatedSection>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {info.map((item, i) => {
              const Icon = item.icon;
              return (
                <AnimatedSection key={item.label} delay={i * 0.1}>
                  <HolographicCard>
                    <div className="p-7 text-center">
                      <div className="text-[9px] font-mono text-primary/40 mb-3">{item.code}</div>
                      <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:box-glow transition-all duration-500">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2 font-mono">{item.label}</div>
                      <div className="text-sm font-medium">{item.value}</div>
                    </div>
                  </HolographicCard>
                </AnimatedSection>
              );
            })}
          </div>

          {/* CTA */}
          <AnimatedSection delay={0.4}>
            <div className="text-center">
              <button
                onClick={() => navigate("/falar-conosco")}
                className="group relative inline-flex items-center gap-3 px-10 py-5 rounded-xl gradient-green font-bold text-foreground transition-all duration-300 hover:scale-105 box-glow hover:box-glow-strong overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Enviar uma mensagem
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-foreground/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700" />
              </button>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageLayout>
  );
}
