import { ReactNode } from "react";
import { motion } from "framer-motion";
import SmartphoneSidebar from "./SmartphoneSidebar";
import ParticleField from "./ParticleField";
import Footer from "./Footer";

interface PageLayoutProps {
  children: ReactNode;
}

export default function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="relative min-h-screen flex flex-col">
      <SmartphoneSidebar />
      
      {/* Ambient background effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <ParticleField />
        <div className="absolute inset-0 grid-pattern opacity-10" />
        <motion.div
          animate={{ y: ["-100%", "300%"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute w-full h-24 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent"
        />
      </div>

      <main className="lg:ml-[240px] xl:lg:ml-[260px] relative z-10 flex-1">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>

      <div className="lg:ml-[240px] xl:lg:ml-[260px]">
        <Footer />
      </div>
    </div>
  );
}
