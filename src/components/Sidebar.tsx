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
    <nav className="flex flex-col gap-1 px-3 py-6">
      <div className="mb-8 px-3">
        <h2 className="text-xl font-heading font-bold tracking-tight">
          <span className="text-primary">Inside</span>{" "}
          <span className="text-foreground">Educ</span>
        </h2>
        <div className="mt-1 h-0.5 w-10 gradient-green rounded-full" />
      </div>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.id;
        return (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
              isActive
                ? "bg-primary/15 text-primary"
                : "text-muted-foreground hover:text-foreground hover:bg-sidebar-accent/50"
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="sidebar-active"
                className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 gradient-green rounded-r-full"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <Icon className="w-4 h-4 shrink-0" />
            <span>{item.label}</span>
            {isActive && (
              <ChevronRight className="w-3 h-3 ml-auto text-primary" />
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 z-40 h-screen w-64 flex-col border-r border-border bg-sidebar">
        <NavContent />
      </aside>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-card border border-border box-glow"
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
              className="lg:hidden fixed left-0 top-0 z-50 h-screen w-72 bg-sidebar border-r border-border"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-lg hover:bg-sidebar-accent/50 transition-colors"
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
