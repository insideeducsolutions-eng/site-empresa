import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence } from "framer-motion";
import HomePage from "./pages/HomePage";
import SobrePage from "./pages/SobrePage";
import PropositoPage from "./pages/PropositoPage";
import SolucoesPage from "./pages/SolucoesPage";
import ProjetosPage from "./pages/ProjetosPage";
import ContatosPage from "./pages/ContatosPage";
import FalarConoscoPage from "./pages/FalarConoscoPage";
import TrabalheConoscoPage from "./pages/TrabalheConoscoPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}>
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/sobre" element={<SobrePage />} />
            <Route path="/proposito" element={<PropositoPage />} />
            <Route path="/solucoes" element={<SolucoesPage />} />
            <Route path="/projetos" element={<ProjetosPage />} />
            <Route path="/contatos" element={<ContatosPage />} />
            <Route path="/falar-conosco" element={<FalarConoscoPage />} />
            <Route path="/trabalhe-conosco" element={<TrabalheConoscoPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
