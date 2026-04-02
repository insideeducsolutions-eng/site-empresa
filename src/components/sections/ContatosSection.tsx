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
    <section id="contatos" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <AnimatedSection>
          <span className="text-sm font-semibold text-primary uppercase tracking-widest">Contato</span>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold mt-2 mb-12">
            Nossos <span className="text-primary text-glow">Contatos</span>
          </h2>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {info.map((item, i) => {
            const Icon = item.icon;
            return (
              <AnimatedSection key={item.label} delay={i * 0.1}>
                <div className="gradient-card rounded-xl p-6 text-center transition-all duration-300 hover:scale-105 hover:box-glow">
                  <Icon className="w-6 h-6 text-primary mx-auto mb-3" />
                  <div className="text-sm text-muted-foreground mb-1">{item.label}</div>
                  <div className="text-sm font-medium">{item.value}</div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
