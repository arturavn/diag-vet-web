
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Loader2 } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useComunicados } from "@/hooks/useComunicados";

const Comunicados = () => {
  const { comunicados, loading } = useComunicados();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('pt-BR');
    } catch {
      return dateString;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 py-16">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={container}
          >
            <motion.div variants={itemVariant} className="text-center mb-12">
              <span className="inline-block mb-3 px-4 py-1.5 bg-blue-100 text-brand-blue rounded-full text-sm font-medium">
                Atualizações
              </span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-montserrat">Comunicados</h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Fique por dentro das últimas atualizações e novidades da DIAGNOSTIC
              </p>
            </motion.div>

            {loading ? (
              <div className="flex items-center justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin" />
                <span className="ml-2">Carregando comunicados...</span>
              </div>
            ) : (
              <motion.div 
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                variants={container}
              >
                {comunicados.map((comunicado) => (
                  <motion.div key={comunicado.id} variants={itemVariant}>
                    <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 h-full hover:-translate-y-1 group">
                      {comunicado.image && (
                        <div 
                          className="h-48 w-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
                          style={{ backgroundImage: `url(${comunicado.image})` }}
                        />
                      )}
                      <CardHeader className="pb-2 relative">
                        <CardDescription className="flex items-center text-brand-blue">
                          <Calendar size={14} className="mr-2" /> {formatDate(comunicado.date)}
                        </CardDescription>
                        <CardTitle className="text-xl text-gray-900 group-hover:text-brand-blue transition-colors">
                          {comunicado.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600">{comunicado.summary}</p>
                      </CardContent>
                      <CardFooter>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white group"
                          asChild
                        >
                          <a href={`https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre: ${comunicado.title}`} target="_blank" rel="noopener noreferrer" className="flex items-center">
                            Ler mais 
                            <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                          </a>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            )}

            {!loading && comunicados.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">Nenhum comunicado disponível no momento.</p>
              </div>
            )}
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Comunicados;
