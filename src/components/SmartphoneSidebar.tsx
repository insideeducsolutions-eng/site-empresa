import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, Info, Target, Lightbulb, FolderOpen, Mail, MessageSquare, Briefcase, Menu, X, Wifi, Battery, Signal
} from "lucide-react";

const navItems = [
  { id: "/", label: "Home", icon: Home },
  { id: "/sobre", label: "Sobre", icon: Info },
  { id: "/proposito", label: "Propósito", icon: Target },
  { id: "/solucoes", label: "Soluções", icon: Lightbulb },
  { id: "/projetos", label: "Projetos", icon: FolderOpen },
  { id: "/contatos", label: "Contatos", icon: Mail },
  { id: "/falar-conosco", label: "Falar Conosco", icon: MessageSquare },
  { id: "/trabalhe-conosco", label: "Carreiras", icon: Briefcase },
];

function useRealTime() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

export default function SmartphoneSidebar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const now = useRealTime();

  const timeStr = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const dateStr = now.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });

  const goTo = (path: string) => {
    navigate(path);
    setMobileOpen(false);
  };

  const PhoneContent = () => (
    <div className="flex flex-col h-full">
      {/* Phone notch / status bar */}
      <div className="relative px-4 pt-3 pb-2">
        <div className="mx-auto w-20 h-5 bg-black rounded-b-xl relative z-10" />
        <div className="flex items-center justify-between mt-1 px-2 text-[10px] text-primary/60">
          <span className="font-mono">{timeStr}</span>
          <div className="flex items-center gap-1">
            <span className="font-mono text-[9px]">{dateStr}</span>
            <Signal className="w-3 h-3" />
            <Wifi className="w-3 h-3" />
            <Battery className="w-3 h-3" />
          </div>
        </div>
      </div>

      {/* Phone screen - app header */}
      <div className="px-4 py-3 border-b border-primary/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-green flex items-center justify-center box-glow">
            <Lightbulb className="w-4 h-4 text-foreground" />
          </div>
          <div>
            <h2 className="text-sm font-heading font-bold leading-none">
              <span className="text-primary">Inside</span>{" "}
              <span className="text-foreground">Educ</span>
            </h2>
            <p className="text-[9px] text-muted-foreground mt-0.5">Educação do Futuro</p>
          </div>
        </div>
      </div>

      {/* App buttons grid */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <div className="grid grid-cols-2 gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => goTo(item.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex flex-col items-center gap-2 rounded-2xl p-4 text-xs font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-primary/20 text-primary border border-primary/40 box-glow"
                    : "bg-muted/20 text-muted-foreground hover:text-foreground hover:bg-muted/40 border border-border/30"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="phone-active-bg"
                    className="absolute inset-0 rounded-2xl bg-primary/10 border border-primary/30"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className={`relative z-10 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 ${
                  isActive ? "gradient-green box-glow" : "bg-muted/30"
                }`}>
                  <Icon className={`w-5 h-5 ${isActive ? "text-foreground" : "text-muted-foreground"}`} />
                </div>
                <span className="relative z-10 text-[11px] truncate w-full text-center">{item.label}</span>
                {isActive && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-3 h-3 rounded-full gradient-green box-glow"
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Phone home bar */}
      <div className="px-6 pb-3 pt-2">
        <div className="mx-auto w-28 h-1 rounded-full bg-foreground/30" />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop - Smartphone shaped sidebar */}
      <aside className="hidden lg:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col">
        <div className="relative">
          <div className="w-[220px] bg-gradient-to-b from-[hsl(210,60%,8%)] to-[hsl(210,60%,5%)] rounded-[2.5rem] border-2 border-primary/20 shadow-[0_0_40px_hsl(140,62%,40%/0.15),0_0_80px_hsl(140,62%,40%/0.05)] overflow-hidden">
            <div className="absolute -left-[3px] top-24 w-[3px] h-8 rounded-l bg-primary/30" />
            <div className="absolute -left-[3px] top-36 w-[3px] h-12 rounded-l bg-primary/30" />
            <div className="absolute -left-[3px] top-52 w-[3px] h-12 rounded-l bg-primary/30" />
            <div className="absolute -right-[3px] top-32 w-[3px] h-16 rounded-r bg-primary/30" />
            <div className="m-[3px] rounded-[2.3rem] overflow-hidden bg-background/95 backdrop-blur-xl" style={{ height: "560px" }}>
              <PhoneContent />
            </div>
          </div>
          <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-primary/5 blur-xl scale-110" />
        </div>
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
              className="lg:hidden fixed left-4 top-4 bottom-4 z-50 w-[260px]"
            >
              <div className="h-full bg-gradient-to-b from-[hsl(210,60%,8%)] to-[hsl(210,60%,5%)] rounded-[2rem] border-2 border-primary/20 shadow-[0_0_40px_hsl(140,62%,40%/0.2)] overflow-hidden">
                <button
                  onClick={() => setMobileOpen(false)}
                  className="absolute top-6 right-4 z-10 p-2 rounded-lg hover:bg-muted/30 transition-colors"
                  aria-label="Fechar menu"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
                <div className="h-full m-[3px] rounded-[1.8rem] overflow-hidden bg-background/95 backdrop-blur-xl">
                  <PhoneContent />
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
