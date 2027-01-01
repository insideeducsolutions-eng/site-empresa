import {
  Instagram,
  Linkedin,
  Phone,
  Mail,
  Lightbulb,
  MapPin,
  Clock,
  ArrowUpRight,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { Link } from "react-router-dom";

const socials = [
  {
    icon: Instagram,
    href: "https://www.instagram.com/insideeduc?igsh=MW00N2tvNjFndGozdw==",
    label: "Instagram",
    color:
      "hover:bg-gradient-to-br hover:from-[#f09433] hover:via-[#e6683c] hover:to-[#bc1888] hover:text-white",
  },
  {
    icon: Linkedin,
    href: "https://www.linkedin.com/in/insideeduc?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
    label: "LinkedIn",
    color: "hover:bg-[#0077b5] hover:text-white",
  },
  {
    icon: MessageCircle,
    href: "https://wa.me/5584999917871",
    label: "WhatsApp",
    color: "hover:bg-[#25d366] hover:text-white",
  },
  {
    icon: Phone,
    href: "tel:+5584999917871",
    label: "Telefone",
    color: "hover:bg-[hsl(140,62%,40%)] hover:text-white",
  },
  {
    icon: Mail,
    href: "mailto:insideeduc.solutions@gmail.com",
    label: "Email",
    color: "hover:bg-gray-800 hover:text-white",
  },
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
    <footer className="relative z-10 overflow-hidden bg-white text-gray-800">
      {/* Linha de destaque superior */}
      <div className="h-1 w-full bg-gradient-to-r from-[hsl(140,62%,40%)] via-[hsl(140,62%,50%)] to-[hsl(140,62%,35%)]" />

      <div className="mx-auto max-w-7xl px-6 pb-8 pt-12 xl:pt-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Marca - 3 colunas */}
          <div className="min-w-0 space-y-5 lg:col-span-3">
            <Link
              to="/"
              className="group inline-flex items-center gap-3 focus:outline-none"
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[hsl(140,62%,40%)] to-[hsl(140,62%,30%)] shadow-[0_10px_24px_-6px_hsla(140,62%,40%,0.35)] transition-transform duration-300 group-hover:scale-105">
                <Lightbulb className="h-6 w-6 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="font-heading text-lg font-bold leading-tight text-gray-900">
                  <span className="text-[hsl(140,62%,40%)]">Inside</span> Educ
                </h3>
                <p className="font-mono text-[10px] tracking-wider text-gray-400">
                  SOLUÇÕES EDUCACIONAIS
                </p>
              </div>
            </Link>

            <p className="max-w-[280px] text-sm leading-relaxed text-gray-500">
              Transformando o futuro da educação por meio da tecnologia,
              inovação e impacto social. Preparando a próxima geração para os
              desafios do mundo digital.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {socials.map((s) => {
                const Icon = s.icon;
                const isExternal = s.href.startsWith("http");
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={s.label}
                    title={s.label}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-400 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-transparent hover:shadow-md ${s.color}`}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Navegação - 2 colunas */}
          <div className="min-w-0 lg:col-span-2">
            <h4 className="mb-5 flex items-center gap-2.5 font-heading text-sm font-bold uppercase tracking-wider text-gray-900">
              <span className="h-4 w-1 flex-shrink-0 rounded-full bg-[hsl(140,62%,40%)]" />
              Navegação
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-3 lg:grid-cols-1">
              {quickLinks.map((link) => (
                <li key={link.to} className="min-w-0">
                  <Link
                    to={link.to}
                    className="group inline-flex items-center text-[13px] text-gray-500 transition-colors duration-200 hover:text-[hsl(140,62%,40%)] xl:text-sm"
                  >
                    <ArrowUpRight className="h-3.5 w-0 flex-shrink-0 overflow-hidden opacity-0 transition-all duration-200 group-hover:mr-1.5 group-hover:w-3.5 group-hover:opacity-100" />
                    <span className="whitespace-nowrap">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato - 4 colunas (mais largo para o e-mail não vazar) */}
          <div className="min-w-0 overflow-hidden lg:col-span-4">
            <h4 className="mb-5 flex items-center gap-2.5 font-heading text-sm font-bold uppercase tracking-wider text-gray-900">
              <span className="h-4 w-1 flex-shrink-0 rounded-full bg-[hsl(140,62%,40%)]" />
              Contato
            </h4>
            <ul className="space-y-4">
              <li className="group flex min-w-0 items-start gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[hsla(140,62%,40%,0.1)] transition-colors group-hover:bg-[hsla(140,62%,40%,0.18)]">
                  <MessageCircle className="h-4 w-4 text-[hsl(140,62%,40%)]" />
                </div>
                <div className="min-w-0 flex-1">
                  <a
                    href="https://wa.me/5584999917871"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-[13px] font-medium text-gray-700 transition-colors hover:text-[hsl(140,62%,40%)] xl:text-sm"
                  >
                    (84) 99991-7871
                  </a>
                  <p className="text-xs text-gray-400">WhatsApp disponível</p>
                </div>
              </li>

              <li className="group flex min-w-0 items-start gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[hsla(140,62%,40%,0.1)] transition-colors group-hover:bg-[hsla(140,62%,40%,0.18)]">
                  <Mail className="h-4 w-4 text-[hsl(140,62%,40%)]" />
                </div>
                <div className="min-w-0 flex-1">
                  <a
                    href="mailto:insideeduc.solutions@gmail.com"
                    className="block break-all text-[13px] font-medium text-gray-700 transition-colors hover:text-[hsl(140,62%,40%)] sm:break-words xl:text-sm"
                  >
                    insideeduc.solutions@gmail.com
                  </a>
                  <p className="text-xs text-gray-400">
                    Respondemos em até 24h
                  </p>
                </div>
              </li>

              <li className="group flex min-w-0 items-start gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[hsla(140,62%,40%,0.1)] transition-colors group-hover:bg-[hsla(140,62%,40%,0.18)]">
                  <MapPin className="h-4 w-4 text-[hsl(140,62%,40%)]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-gray-700 xl:text-sm">
                    Natal, RN — Brasil
                  </p>
                  <p className="text-xs text-gray-400">Atuação nacional</p>
                </div>
              </li>

              <li className="group flex min-w-0 items-start gap-3">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-[hsla(140,62%,40%,0.1)] transition-colors group-hover:bg-[hsla(140,62%,40%,0.18)]">
                  <Clock className="h-4 w-4 text-[hsl(140,62%,40%)]" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-gray-700 xl:text-sm">
                    Seg - Sex · 08h às 18h
                  </p>
                  <p className="text-xs text-gray-400">Horário comercial</p>
                </div>
              </li>
            </ul>
          </div>

          {/* CTA - 3 colunas */}
          <div className="min-w-0 lg:col-span-3">
            <h4 className="mb-5 flex items-center gap-2.5 font-heading text-sm font-bold uppercase tracking-wider text-gray-900">
              <span className="h-4 w-1 flex-shrink-0 rounded-full bg-[hsl(140,62%,40%)]" />
              Vamos conversar?
            </h4>
            <p className="mb-5 text-sm leading-relaxed text-gray-500">
              Tem um projeto educacional em mente? Entre em contato e vamos
              transformar ideias em soluções inovadoras.
            </p>
            <div className="flex flex-col gap-3">
              <Link
                to="/falar-conosco"
                className="group inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-[hsl(140,62%,40%)] to-[hsl(140,62%,30%)] px-4 py-3 text-sm font-bold text-white shadow-[0_10px_24px_-6px_hsla(140,62%,40%,0.35)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_28px_-6px_hsla(140,62%,40%,0.42)]"
              >
                <Mail className="h-4 w-4 flex-shrink-0" />
                Fale Conosco
                <ArrowUpRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <a
                href="https://wa.me/5584999917871"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-[#25d366] px-4 py-2.5 text-sm font-bold text-[#25d366] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#25d366] hover:text-white"
              >
                <MessageCircle className="h-4 w-4 flex-shrink-0" />
                WhatsApp
                <ExternalLink className="h-3.5 w-3.5 flex-shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-10 border-t border-gray-100 pt-6">
          <p className="text-center text-xs text-gray-400">
            © {new Date().getFullYear()} Inside Educ — Todos os direitos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}