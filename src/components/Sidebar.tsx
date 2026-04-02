import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, Info, Target, Lightbulb, FolderOpen, Mail, MessageSquare, Briefcase, Menu, X, ChevronRight
} from "lucide-react";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "sobre", label: "Sobre a Inside", icon: Info },
  { id: "proposito", label: "Nosso Propósito", icon: Target },
  { id: "solucoes", label: "Soluções", icon: Lightbulb },
  { id: "projetos", label: "Projetos", icon: FolderOpen },
  { id: "contatos", label: "Contatos", icon: Mail },
  { id: "falar-conosco", label: "Falar Conosco", icon: MessageSquare },
  { id: "trabalhe-conosco", label: "Trabalhe Conosco", icon: Briefcase },
];

export default function Sidebar() {
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => document.getElementById(item.id));
      const scrollPos = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPos) {
          setActive(navItems[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  const NavContent = () => (
    <nav className="flex flex-col h-full px-4 py-8">
      {/* Logo */}
      <div className="mb-10 px-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-green flex items-center justify-center box-glow">
            <span className="text-sm font-bold text-foreground">IE</span>
          </div>
          <div>
            <h2 className="text-lg font-heading font-bold tracking-tight leading-none">
              <span className="text-primary">Inside</span>{" "}
              <span className="text-foreground">Educ</span>
            </h2>
          </div>
        </div>
        <div className="mt-3 h-px bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" />
      </div>

      {/* Nav items */}
      <div className="flex flex-col gap-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
                isActive
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/30"
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-7 gradient-green rounded-r-full box-glow"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className={`w-4 h-4 shrink-0 transition-all duration-300 ${isActive ? 'text-primary' : 'group-hover:text-primary/70'}`} />
              <span className="truncate">{item.label}</span>
              {isActive && (
                <ChevronRight className="w-3 h-3 ml-auto text-primary" />
              )}
            </button>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="mt-auto pt-6">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent mb-6" />
        <button
          onClick={() => scrollTo("falar-conosco")}
          className="w-full px-4 py-3 rounded-xl gradient-green text-sm font-bold text-foreground transition-all duration-300 hover:scale-[1.02] box-glow hover:box-glow-strong"
        >
          Fale Conosco
        </button>
      </div>
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 z-40 h-screen w-[260px] flex-col border-r border-border/50 bg-sidebar/95 backdrop-blur-xl">
        <NavContent />
      </aside>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-5 left-5 z-50 p-3 rounded-xl bg-card/90 backdrop-blur-sm border border-border/50 box-glow transition-all hover:scale-105"
        aria-label="Abrir menu"
      >
        <Menu className="w-5 h-5 text-primary" />
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="lg:hidden fixed left-0 top-0 z-50 h-screen w-[280px] bg-sidebar/98 backdrop-blur-xl border-r border-border/50"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-lg hover:bg-muted/30 transition-colors"
                aria-label="Fechar menu"
              >
                <X className="w-5 h-5 text-muted-foreground" />
              </button>
              <NavContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
