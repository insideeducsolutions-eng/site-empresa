import { Instagram, Linkedin, Phone, Mail, Lightbulb } from "lucide-react";

const socials = [
  { icon: Instagram, href: "https://www.instagram.com/insideeduc?igsh=MW00N2tvNjFndGozdw==", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/insideeduc?utm_source=share_via&utm_content=profile&utm_medium=member_ios", label: "LinkedIn" },
  { icon: Phone, href: "tel:+5584999917871", label: "Telefone" },
  { icon: Mail, href: "mailto:insideeduc.solutions@gmail.com", label: "Email" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/30 bg-background/80 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-green flex items-center justify-center box-glow">
              <Lightbulb className="w-5 h-5 text-foreground" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm">
                <span className="text-primary">Inside</span> Educ
              </h3>
              <p className="text-[10px] text-muted-foreground font-mono">Soluções Educacionais</p>
            </div>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {socials.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-10 h-10 rounded-xl border border-border/50 bg-muted/20 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 hover:bg-primary/10 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          {/* Contact info */}
          <div className="text-center md:text-right text-xs text-muted-foreground font-mono space-y-1">
            <p>(84) 99991-7871</p>
            <p>insideeduc.solutions@gmail.com</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-border/20 text-center">
          <p className="text-[10px] text-muted-foreground/50 font-mono">
            © {new Date().getFullYear()} Inside Educ — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
