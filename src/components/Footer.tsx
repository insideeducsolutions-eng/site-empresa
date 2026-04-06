import { Instagram, Linkedin, Phone, Mail, Lightbulb, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

const socials = [
  { icon: Instagram, href: "https://www.instagram.com/insideeduc?igsh=MW00N2tvNjFndGozdw==", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/insideeduc?utm_source=share_via&utm_content=profile&utm_medium=member_ios", label: "LinkedIn" },
  { icon: Phone, href: "tel:+5584999917871", label: "Telefone" },
  { icon: Mail, href: "mailto:insideeduc.solutions@gmail.com", label: "Email" },
];

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Sobre", to: "/sobre" },
  { label: "Propósito", to: "/proposito" },
  { label: "Soluções", to: "/solucoes" },
  { label: "Projetos", to: "/projetos" },
  { label: "Contatos", to: "/contatos" },
  { label: "Falar Conosco", to: "/falar-conosco" },
  { label: "Carreiras", to: "/trabalhe-conosco" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-white text-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[hsl(140,62%,40%)] to-[hsl(140,62%,30%)] flex items-center justify-center shadow-lg">
                <Lightbulb className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base">
                  <span className="text-[hsl(140,62%,40%)]">Inside</span> Educ
                </h3>
                <p className="text-[10px] text-gray-500 font-mono">Soluções Educacionais</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 leading-relaxed">
              Transformando o futuro da educação por meio da tecnologia, inovação e impacto social.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center text-gray-500 hover:text-[hsl(140,62%,40%)] hover:border-[hsl(140,62%,40%)/0.4] hover:bg-[hsl(140,62%,40%)/0.05] transition-all duration-300"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-4 text-gray-900 uppercase tracking-wider">Navegação</h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-500 hover:text-[hsl(140,62%,40%)] transition-colors duration-200 flex items-center gap-1 group"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-4 text-gray-900 uppercase tracking-wider">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[hsl(140,62%,40%)] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-700">(84) 99991-7871</p>
                  <p className="text-xs text-gray-400">WhatsApp disponível</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[hsl(140,62%,40%)] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-700">insideeduc.solutions@gmail.com</p>
                  <p className="text-xs text-gray-400">Respondemos em até 24h</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[hsl(140,62%,40%)] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Natal, RN</p>
                  <p className="text-xs text-gray-400">Brasil</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[hsl(140,62%,40%)] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm font-medium text-gray-700">Seg - Sex</p>
                  <p className="text-xs text-gray-400">08:00 - 18:00</p>
                </div>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-4 text-gray-900 uppercase tracking-wider">Vamos conversar?</h4>
            <p className="text-sm text-gray-500 mb-5 leading-relaxed">
              Tem um projeto em mente? Entre em contato e vamos transformar ideias em realidade.
            </p>
            <Link
              to="/falar-conosco"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[hsl(140,62%,40%)] to-[hsl(140,62%,30%)] text-white font-bold text-sm shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
              Fale Conosco
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Inside Educ — Todos os direitos reservados.
          </p>
          <p className="text-xs text-gray-400">
            Feito com 💚 para transformar a educação
          </p>
        </div>
      </div>
    </footer>
  );
}
