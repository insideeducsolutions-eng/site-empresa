import { ReactNode, useRef, useState } from "react";
import { motion } from "framer-motion";

interface HolographicCardProps {
  children: ReactNode;
  className?: string;
  glowColor?: string;
}

export default function HolographicCard({ children, className = "", glowColor }: HolographicCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  const handleMouse = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setMousePos({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className={`group relative rounded-2xl overflow-hidden cursor-pointer ${className}`}
      style={{
        background: `radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, hsl(140 62% 40% / 0.08), transparent 50%)`,
      }}
    >
      {/* Border glow */}
      <div className="absolute inset-0 rounded-2xl border border-primary/20 group-hover:border-primary/40 transition-all duration-500" />
      
      {/* Top scanline */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-6 h-6">
        <div className="absolute top-0 left-0 w-full h-px bg-primary/40 group-hover:bg-primary/60 transition-colors" />
        <div className="absolute top-0 left-0 h-full w-px bg-primary/40 group-hover:bg-primary/60 transition-colors" />
      </div>
      <div className="absolute top-0 right-0 w-6 h-6">
        <div className="absolute top-0 right-0 w-full h-px bg-primary/40 group-hover:bg-primary/60 transition-colors" />
        <div className="absolute top-0 right-0 h-full w-px bg-primary/40 group-hover:bg-primary/60 transition-colors" />
      </div>
      <div className="absolute bottom-0 left-0 w-6 h-6">
        <div className="absolute bottom-0 left-0 w-full h-px bg-primary/40 group-hover:bg-primary/60 transition-colors" />
        <div className="absolute bottom-0 left-0 h-full w-px bg-primary/40 group-hover:bg-primary/60 transition-colors" />
      </div>
      <div className="absolute bottom-0 right-0 w-6 h-6">
        <div className="absolute bottom-0 right-0 w-full h-px bg-primary/40 group-hover:bg-primary/60 transition-colors" />
        <div className="absolute bottom-0 right-0 h-full w-px bg-primary/40 group-hover:bg-primary/60 transition-colors" />
      </div>

      {/* Content */}
      <div className="relative z-10 gradient-card rounded-2xl">
        {children}
      </div>
    </motion.div>
  );
}
