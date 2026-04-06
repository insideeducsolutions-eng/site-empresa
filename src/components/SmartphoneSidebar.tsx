import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home, Info, Target, Lightbulb, FolderOpen, Mail, MessageSquare, Briefcase, Menu, ChevronLeft, Wifi, Battery, Signal,
  Instagram, Linkedin, Phone, Mail as MailIcon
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

const socialLinks = [
  { icon: Instagram, href: "https://www.instagram.com/insideeduc?igsh=MW00N2tvNjFndGozdw==", label: "Instagram" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/insideeduc?utm_source=share_via&utm_content=profile&utm_medium=member_ios", label: "LinkedIn" },
  { icon: Phone, href: "tel:+5584999917871", label: "Telefone" },
  { icon: MailIcon, href: "mailto:insideeduc.solutions@gmail.com", label: "Email" },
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
  const [booted, setBooted] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const now = useRealTime();

  const timeStr = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
  const dateStr = now.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });

  // Boot animation on first load
  useEffect(() => {
    const timer = setTimeout(() => setBooted(true), 2200);
    return () => clearTimeout(timer);
  }, []);

  const goTo = (path: string) => {
    navigate(path);
    setMobileOpen(false);
  };

  const BootScreen = () => (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.5, delay: 1.8 }}
      className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-background rounded-[1.8rem]"
    >
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.2, 1], opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-16 h-16 rounded-2xl gradient-green flex items-center justify-center box-glow mb-4"
      >
        <Lightbulb className="w-8 h-8 text-foreground" />
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="text-center"
      >
        <h2 className="text-sm font-heading font-bold">
          <span className="text-primary">Inside</span> Educ
        </h2>
        <p className="text-[9px] text-muted-foreground mt-1">Soluções Educacionais</p>
      </motion.div>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="mt-6 w-20 h-0.5 rounded-full bg-primary/40 origin-left"
      />
    </motion.div>
  );

  const PhoneContent = () => (
    <div className="flex flex-col h-full">
      {/* Phone notch / status bar */}
      <div className="relative px-3 pt-2 pb-1">
        <div className="mx-auto w-16 h-4 bg-black rounded-b-xl relative z-10" />
        <div className="flex items-center justify-between mt-1 px-1 text-[9px] text-primary/60">
          <span className="font-mono">{timeStr}</span>
          <div className="flex items-center gap-1">
            <Signal className="w-2.5 h-2.5" />
            <Wifi className="w-2.5 h-2.5" />
            <Battery className="w-2.5 h-2.5" />
          </div>
        </div>
        <div className="text-center text-[9px] font-mono text-primary/50 mt-0.5">{dateStr}</div>
      </div>

      {/* Phone screen - app header */}
      <div className="px-3 py-2 border-b border-primary/10">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg gradient-green flex items-center justify-center box-glow">
            <Lightbulb className="w-3.5 h-3.5 text-foreground" />
          </div>
          <div>
            <h2 className="text-xs font-heading font-bold leading-none">
              <span className="text-primary">Inside</span>{" "}
              <span className="text-foreground">Educ</span>
            </h2>
            <p className="text-[8px] text-muted-foreground mt-0.5">Soluções Educacionais</p>
          </div>
        </div>
      </div>

      {/* App buttons grid */}
      <div className="flex-1 overflow-y-auto px-2 py-3">
        <div className="grid grid-cols-2 gap-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => goTo(item.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`relative flex flex-col items-center gap-1.5 rounded-xl p-3 text-xs font-medium transition-all duration-300 ${
                  isActive
                    ? "bg-primary/20 text-primary border border-primary/40 box-glow"
                    : "bg-muted/20 text-muted-foreground hover:text-foreground hover:bg-muted/40 border border-border/30"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="phone-active-bg"
                    className="absolute inset-0 rounded-xl bg-primary/10 border border-primary/30"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className={`relative z-10 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 ${
                  isActive ? "gradient-green box-glow" : "bg-muted/30"
                }`}>
                  <Icon className={`w-4 h-4 ${isActive ? "text-foreground" : "text-muted-foreground"}`} />
                </div>
                <span className="relative z-10 text-[10px] truncate w-full text-center">{item.label}</span>
                {isActive && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full gradient-green box-glow"
                  />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Phone home bar */}
      <div className="px-4 pb-2 pt-1">
        <div className="mx-auto w-20 h-1 rounded-full bg-foreground/30" />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop - Smartphone shaped sidebar */}
      <aside className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 z-40 flex-col items-center gap-4">
        <div className="relative">
          <div className="w-[200px] xl:w-[220px] bg-gradient-to-b from-[hsl(210,60%,8%)] to-[hsl(210,60%,5%)] rounded-[2rem] border-2 border-primary/20 shadow-[0_0_40px_hsl(140,62%,40%/0.15),0_0_80px_hsl(140,62%,40%/0.05)] overflow-hidden">
            <div className="absolute -left-[3px] top-20 w-[3px] h-6 rounded-l bg-primary/30" />
            <div className="absolute -left-[3px] top-28 w-[3px] h-10 rounded-l bg-primary/30" />
            <div className="absolute -left-[3px] top-40 w-[3px] h-10 rounded-l bg-primary/30" />
            <div className="absolute -right-[3px] top-28 w-[3px] h-14 rounded-r bg-primary/30" />
            <div className="relative m-[3px] rounded-[1.8rem] overflow-hidden bg-background/95 backdrop-blur-xl" style={{ height: "min(520px, calc(100vh - 160px))" }}>
              {!booted && <BootScreen />}
              <PhoneContent />
            </div>
          </div>
          <div className="absolute inset-0 -z-10 rounded-[2rem] bg-primary/5 blur-xl scale-110" />
        </div>

        {/* Social links below smartphone */}
        <div className="flex items-center gap-2">
          {socialLinks.map((s) => {
            const Icon = s.icon;
            return (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-8 h-8 rounded-lg border border-border/40 bg-background/80 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/40 transition-all duration-300"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            );
          })}
        </div>
      </aside>

      {/* Mobile/Tablet hamburger - arrow toggle */}
      <AnimatePresence>
        {!mobileOpen && (
          <motion.button
            initial={{ x: -60 }}
            animate={{ x: 0 }}
            exit={{ x: -60 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            onClick={() => setMobileOpen(true)}
            className="lg:hidden fixed top-5 left-5 z-50 p-3 rounded-xl bg-card/90 backdrop-blur-sm border border-border/50 box-glow transition-all hover:scale-105"
            aria-label="Abrir menu"
          >
            <Menu className="w-5 h-5 text-primary" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Mobile/Tablet overlay */}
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
              className="lg:hidden fixed left-0 top-0 bottom-0 z-50 flex items-center pl-4"
            >
              <div className="flex flex-col items-center gap-3">
                <div className="relative">
                  {/* Phone shell */}
                  <div className="w-[220px] bg-gradient-to-b from-[hsl(210,60%,8%)] to-[hsl(210,60%,5%)] rounded-[2rem] border-2 border-primary/20 shadow-[0_0_40px_hsl(140,62%,40%/0.2)] overflow-hidden">
                    <div className="absolute -left-[3px] top-20 w-[3px] h-6 rounded-l bg-primary/30" />
                    <div className="absolute -left-[3px] top-28 w-[3px] h-10 rounded-l bg-primary/30" />
                    <div className="absolute -right-[3px] top-28 w-[3px] h-14 rounded-r bg-primary/30" />
                    <div className="m-[3px] rounded-[1.8rem] overflow-hidden bg-background/95 backdrop-blur-xl" style={{ height: "min(480px, calc(100vh - 160px))" }}>
                      <PhoneContent />
                    </div>
                  </div>
                  {/* Arrow to close */}
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 w-10 h-16 rounded-r-xl bg-primary/20 border border-primary/30 border-l-0 flex items-center justify-center hover:bg-primary/30 transition-colors"
                    aria-label="Fechar menu"
                  >
                    <ChevronLeft className="w-5 h-5 text-primary" />
                  </button>
                </div>
                {/* Social links */}
                <div className="flex items-center gap-2">
                  {socialLinks.map((s) => {
                    const Icon = s.icon;
                    return (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.label}
                        className="w-8 h-8 rounded-lg border border-border/40 bg-background/80 flex items-center justify-center text-muted-foreground hover:text-primary transition-all"
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
