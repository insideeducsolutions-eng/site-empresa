import { CONTACT_MAILTO } from "@/lib/contact";
import { Instagram, Linkedin, Phone, Mail, Lightbulb, MapPin, Clock, ArrowUpRight, MessageCircle, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";


const socials = [
  { icon: Instagram, href: "https://www.instagram.com/insideeduc?igsh=MW00N2tvNjFndGozdw==", label: "Instagram", color: "hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#bc1888] hover:text-white" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/insideeduc?utm_source=share_via&utm_content=profile&utm_medium=member_ios", label: "LinkedIn", color: "hover:bg-[#0077b5] hover:text-white" },
  { icon: MessageCircle, href: "https://wa.me/5584999917871", label: "WhatsApp", color: "hover:bg-[#25d366] hover:text-white" },
  { icon: Phone, href: "tel:+5584999917871", label: "Telefone", color: "hover:bg-[hsl(140,62%,40%)] hover:text-white" },
  { icon: Mail, href: "mailto:insideeduc.solutions@gmail.com", label: "Email", color: "hover:bg-gray-800 hover:text-white" },
];

const quickLinks = [
  { label: "Home", to: "/" },
  { label: "Sobre", to: "/sobre" },
  { label: "Propósito", to: "/proposito" },
  { label: "Soluções", to: "/solucoes" },
  { label: "Projetos", to: "/projetos" },
  { label: "Contatos", to: "/contatos" },
  { label: "Falar Conosco", to: CONTACT_MAILTO },
  { label: "Carreiras", to: "/trabalhe-conosco" },
];

export default function Footer() {
  return (
    <footer className="relative z-10 bg-white text-gray-800 overflow-hidden">
      {/* Top accent line */}
      <div className="h-1 w-full bg-gradient-to-r from-[hsl(140,62%,40%)] via-[hsl(140,62%,50%)] to-[hsl(140,62%,35%)]" />

      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[hsl(140,62%,40%)] to-[hsl(140,62%,30%)] flex items-center justify-center shadow-lg shadow-[hsl(140,62%,40%)/0.3]">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-lg">
                  <span className="text-[hsl(140,62%,40%)]">Inside</span> Educ
                </h3>
                <p className="text-[10px] text-gray-400 font-mono tracking-wider">SOLUÇÕES EDUCACIONAIS</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Transformando o futuro da educação por meio da tecnologia, inovação e impacto social. Preparando a próxima geração para os desafios do mundo digital.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className={`w-10 h-10 rounded-xl border border-gray-200 bg-gray-50 flex items-center justify-center text-gray-400 transition-all duration-300 hover:border-transparent hover:shadow-lg hover:scale-110 ${s.color}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-5 text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <div className="w-1.5 h-5 rounded-full bg-[hsl(140,62%,40%)]" />
              Navegação
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-gray-500 hover:text-[hsl(140,62%,40%)] transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-5 text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <div className="w-1.5 h-5 rounded-full bg-[hsl(140,62%,40%)]" />
              Contato
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-[hsl(140,62%,40%)/0.1] flex items-center justify-center flex-shrink-0 group-hover:bg-[hsl(140,62%,40%)/0.2] transition-colors">
                  <MessageCircle className="w-4 h-4 text-[hsl(140,62%,40%)]" />
                </div>
                <div>
                  <a href="https://wa.me/5584999917871" target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-gray-700 hover:text-[hsl(140,62%,40%)] transition-colors">
                    (84) 99991-7871
                  </a>
                  <p className="text-xs text-gray-400">WhatsApp disponível</p>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-[hsl(140,62%,40%)/0.1] flex items-center justify-center flex-shrink-0 group-hover:bg-[hsl(140,62%,40%)/0.2] transition-colors">
                  <Mail className="w-4 h-4 text-[hsl(140,62%,40%)]" />
                </div>
                <div>
                  <a href="mailto:insideeduc.solutions@gmail.com" className="text-sm font-medium text-gray-700 hover:text-[hsl(140,62%,40%)] transition-colors">
                    insideeduc.solutions@gmail.com
                  </a>
                  <p className="text-xs text-gray-400">Respondemos em até 24h</p>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-[hsl(140,62%,40%)/0.1] flex items-center justify-center flex-shrink-0 group-hover:bg-[hsl(140,62%,40%)/0.2] transition-colors">
                  <MapPin className="w-4 h-4 text-[hsl(140,62%,40%)]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Natal, RN — Brasil</p>
                  <p className="text-xs text-gray-400">Atuação nacional</p>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-lg bg-[hsl(140,62%,40%)/0.1] flex items-center justify-center flex-shrink-0 group-hover:bg-[hsl(140,62%,40%)/0.2] transition-colors">
                  <Clock className="w-4 h-4 text-[hsl(140,62%,40%)]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">Seg - Sex · 08h às 18h</p>
                  <p className="text-xs text-gray-400">Horário comercial</p>
                </div>
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-5 text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <div className="w-1.5 h-5 rounded-full bg-[hsl(140,62%,40%)]" />
              Vamos conversar?
            </h4>
            <p className="text-sm text-gray-500 mb-5 leading-relaxed">
              Tem um projeto educacional em mente? Entre em contato e vamos transformar ideias em soluções inovadoras.
            </p>
            <Link
              to={CONTACT_MAILTO}
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-[hsl(140,62%,40%)] to-[hsl(140,62%,30%)] text-white font-bold text-sm shadow-lg shadow-[hsl(140,62%,40%)/0.3] hover:shadow-xl hover:shadow-[hsl(140,62%,40%)/0.4] hover:scale-105 transition-all duration-300"
            >
              <Mail className="w-4 h-4" />
              Fale Conosco
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <a
              href="https://wa.me/5584999917871"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 px-6 py-3 rounded-xl border-2 border-[#25d366] text-[#25d366] font-bold text-sm hover:bg-[#25d366] hover:text-white transition-all duration-300 hover:scale-105"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 pt-6 border-t border-gray-100">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-400">
              © {new Date().getFullYear()} Inside Educ — Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-1 text-xs text-gray-400">
              <span>Feito com</span>
              <span className="text-[hsl(140,62%,40%)] text-base">💚</span>
              <span>para transformar a educação</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
