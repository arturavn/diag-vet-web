
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useComunicados } from "@/hooks/useComunicados";

const Comunicados = () => {
  const { comunicados, loading } = useComunicados();

  console.log('Comunicados page - comunicados:', comunicados);
  console.log('Comunicados page - loading:', loading);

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
      // Se a data já está no formato brasileiro, retorna como está
      if (dateString && dateString.includes('/')) {
        return dateString;
      }
      // Tenta formatar como data ISO
      const date = new Date(dateString);
      if (!isNaN(date.getTime())) {
        return date.toLocaleDateString('pt-BR');
      }
      // Se não conseguir formatar, retorna a string original
      return dateString;
    } catch {
      return dateString || 'Data não disponível';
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
              <>
                {comunicados.length > 0 ? (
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
                              <Link to={`/comunicado/${comunicado.id}`} className="flex items-center">
                                Ler mais 
                                <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                              </Link>
                            </Button>
                          </CardFooter>
                        </Card>
                      </motion.div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div variants={itemVariant} className="text-center py-12">
                    <div className="bg-gray-50 rounded-lg p-8 max-w-md mx-auto">
                      <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">Nenhum comunicado encontrado</h3>
                      <p className="text-gray-500">Não há comunicados disponíveis no momento.</p>
                    </div>
                  </motion.div>
                )}
              </>
            )}
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Comunicados;
