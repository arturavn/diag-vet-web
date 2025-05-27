
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useComunicados } from "@/hooks/useComunicados";

const ComunicadoDetalhes = () => {
  const { id } = useParams<{ id: string }>();
  const { comunicados, loading } = useComunicados();
  
  const comunicado = comunicados.find(c => c.id === id);

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('pt-BR');
    } catch {
      return dateString;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-24 flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-blue mx-auto mb-4"></div>
            <p>Carregando comunicado...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!comunicado) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow pt-24 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Comunicado não encontrado</h1>
            <p className="text-gray-600 mb-8">O comunicado que você está procurando não existe ou foi removido.</p>
            <Button asChild>
              <Link to="/comunicados">Voltar aos comunicados</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 py-16 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            {/* Botão voltar */}
            <Button variant="ghost" asChild className="mb-8">
              <Link to="/comunicados" className="flex items-center">
                <ArrowLeft size={18} className="mr-2" />
                Voltar aos comunicados
              </Link>
            </Button>

            {/* Imagem principal */}
            {comunicado.image && (
              <div className="mb-8 rounded-lg overflow-hidden shadow-lg">
                <img 
                  src={comunicado.image} 
                  alt={comunicado.title}
                  className="w-full h-64 md:h-96 object-cover"
                />
              </div>
            )}

            {/* Cabeçalho do comunicado */}
            <div className="mb-8">
              <div className="flex items-center text-brand-blue mb-4">
                <Calendar size={16} className="mr-2" />
                <span className="text-sm font-medium">{formatDate(comunicado.date)}</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-montserrat">
                {comunicado.title}
              </h1>
            </div>

            {/* Conteúdo do comunicado */}
            <div className="prose prose-lg max-w-none mb-12">
              <div className="bg-gray-50 rounded-lg p-6 border-l-4 border-brand-blue">
                <p className="text-lg text-gray-700 leading-relaxed mb-0">
                  {comunicado.summary}
                </p>
              </div>
            </div>

            {/* Ações */}
            <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-gray-200">
              <Button 
                className="bg-green-500 hover:bg-green-600 flex items-center justify-center"
                asChild
              >
                <a 
                  href={`https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre: ${comunicado.title}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <MessageCircle size={18} className="mr-2" />
                  Falar no WhatsApp
                </a>
              </Button>
              
              <Button variant="outline" asChild>
                <Link to="/comunicados">
                  Ver outros comunicados
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default ComunicadoDetalhes;
