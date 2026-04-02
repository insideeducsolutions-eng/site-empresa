import { motion } from "framer-motion";
import AnimatedSection from "../AnimatedSection";
import { MapPin, Phone, Mail as MailIcon, Clock } from "lucide-react";

const info = [
  { icon: MapPin, label: "Endereço", value: "São Paulo, SP - Brasil" },
  { icon: Phone, label: "Telefone", value: "+55 (11) 9999-9999" },
  { icon: MailIcon, label: "Email", value: "contato@insideeduc.com.br" },
  { icon: Clock, label: "Horário", value: "Seg-Sex: 9h - 18h" },
];

export default function ContatosSection() {
  return (
    <section id="contatos" className="py-28 px-6 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px]" />

      <div className="relative z-10 max-w-6xl mx-auto">
        <AnimatedSection>
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-bold text-primary uppercase tracking-[0.2em] mb-4 px-3 py-1 rounded-full border border-primary/30 bg-primary/10">
              Contato
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold">
              Nossos <span className="text-primary text-glow">Contatos</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {info.map((item, i) => {
            const Icon = item.icon;
            return (
              <AnimatedSection key={item.label} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="gradient-card rounded-2xl p-7 text-center border border-border/50 hover:border-primary/30 transition-all duration-500 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 group-hover:box-glow transition-all duration-500">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{item.label}</div>
                  <div className="text-sm font-medium">{item.value}</div>
                </motion.div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
