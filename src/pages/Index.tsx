import Sidebar from "@/components/Sidebar";
import HeroSection from "@/components/sections/HeroSection";
import SobreSection from "@/components/sections/SobreSection";
import PropositoSection from "@/components/sections/PropositoSection";
import SolucoesSection from "@/components/sections/SolucoesSection";
import ProjetosSection from "@/components/sections/ProjetosSection";
import ContatosSection from "@/components/sections/ContatosSection";
import FalarConoscoSection from "@/components/sections/FalarConoscoSection";
import TrabalheConoscoSection from "@/components/sections/TrabalheConoscoSection";

const Index = () => {
  return (
    <div className="relative">
      <Sidebar />
      <main className="lg:ml-[260px]">
        <HeroSection />
        <SobreSection />
        <PropositoSection />
        <SolucoesSection />
        <ProjetosSection />
        <ContatosSection />
        <FalarConoscoSection />
        <TrabalheConoscoSection />
        <footer className="py-8 px-6 text-center border-t border-border">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Inside Educ. Todos os direitos reservados.
          </p>
        </footer>
      </main>
    </div>
  );
};

export default Index;
