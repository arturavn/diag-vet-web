
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Index from "./pages/Index";
import Admin from "./pages/Admin";
import Empresa from "./pages/Empresa";
import Exames from "./pages/Exames";
import Servicos from "./pages/Servicos";
import ComunicadoDetalhes from "./pages/ComunicadoDetalhes";
import NotFound from "./pages/NotFound";
import AdminComunicados from "./pages/AdminComunicados";
import Formulario from "./pages/Formulario";
import WhatsAppButton from "@/components/ui/whatsapp-button";

const queryClient = new QueryClient();

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      window.requestAnimationFrame(() => {
        document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" });
      });
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);

  return null;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/empresa" element={<Empresa />} />
            <Route path="/exames" element={<Exames />} />
            <Route path="/servicos" element={<Servicos />} />
            <Route path="/comunicado/:id" element={<ComunicadoDetalhes />} />
            <Route path="/admincomunicados" element={<AdminComunicados />} />
            <Route path="/formularios/:id" element={<Formulario />} />
            {/* Future routes will be added here */}
            {/* <Route path="/requisicoes" element={<Requisicoes />} />
            <Route path="/resultados" element={<Resultados />} /> */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
        <WhatsAppButton phoneNumber="5561996490628" />
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
