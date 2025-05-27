
import { useState } from "react";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, Settings } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ComunicadosAdmin from "@/components/admin/ComunicadosAdmin";
import AdminAuthCheck from "@/components/admin/AdminAuthCheck";

interface Comunicado {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
}

const Comunicados = () => {
  const [isAdminMode, setIsAdminMode] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [comunicados, setComunicados] = useState<Comunicado[]>([
    {
      id: "1",
      title: "Novas técnicas de diagnóstico para parasitoses",
      date: "20/05/2023",
      summary: "A DIAGNOSTIC implementa novas técnicas para diagnóstico de parasitoses em pequenos animais, aumentando a precisão e reduzindo o tempo de liberação dos resultados.",
      image: "https://images.unsplash.com/photo-1452960962994-acf4fd70b632"
    },
    {
      id: "2",
      title: "Ampliação da rede de logística para amostras",
      date: "12/04/2023",
      summary: "A partir de junho, nossa rede de coleta e transporte de amostras passa a atender mais 50 cidades em todo o Brasil, facilitando o acesso aos nossos serviços.",
      image: "https://images.unsplash.com/photo-1439886183900-e79ec0057170"
    },
    {
      id: "3",
      title: "Acreditação internacional para exames moleculares",
      date: "03/03/2023",
      summary: "Nossa equipe de Biologia Molecular acaba de receber acreditação internacional, confirmando a excelência técnica e qualidade dos nossos exames.",
      image: "https://images.unsplash.com/photo-1441057206919-63d19fac2369"
    }
  ]);

  const handleAddComunicado = (newComunicado: Omit<Comunicado, 'id'>) => {
    const comunicado: Comunicado = {
      ...newComunicado,
      id: Date.now().toString(),
      image: newComunicado.image || "https://images.unsplash.com/photo-1452960962994-acf4fd70b632"
    };
    setComunicados([comunicado, ...comunicados]);
  };

  const handleEditComunicado = (id: string, updatedComunicado: Omit<Comunicado, 'id'>) => {
    setComunicados(comunicados.map(c => 
      c.id === id 
        ? { ...updatedComunicado, id, image: updatedComunicado.image || c.image }
        : c
    ));
  };

  const handleDeleteComunicado = (id: string) => {
    setComunicados(comunicados.filter(c => c.id !== id));
  };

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

  const toggleAdminMode = () => {
    if (!isAdminMode && !isAuthenticated) {
      // Precisa autenticar primeiro
      return;
    }
    setIsAdminMode(!isAdminMode);
  };

  const handleAuthentication = () => {
    setIsAuthenticated(true);
    setIsAdminMode(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 py-16">
          {!isAuthenticated && isAdminMode === false ? (
            // Modo visualização normal
            <>
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.2 }}
                variants={container}
              >
                <motion.div variants={itemVariant} className="text-center mb-12">
                  <div className="flex justify-between items-center mb-6">
                    <div className="flex-1">
                      <span className="inline-block mb-3 px-4 py-1.5 bg-blue-100 text-brand-blue rounded-full text-sm font-medium">
                        Atualizações
                      </span>
                      <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-montserrat">Comunicados</h1>
                      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                        Fique por dentro das últimas atualizações e novidades da DIAGNOSTIC
                      </p>
                    </div>
                    <Button variant="outline" onClick={() => setIsAdminMode(true)} className="flex items-center gap-2">
                      <Settings size={18} />
                      Área Admin
                    </Button>
                  </div>
                </motion.div>

                <motion.div 
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                  variants={container}
                >
                  {comunicados.map((comunicado) => (
                    <motion.div key={comunicado.id} variants={itemVariant}>
                      <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 h-full hover:-translate-y-1 group">
                        <div 
                          className="h-48 w-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
                          style={{ backgroundImage: `url(${comunicado.image})` }}
                        />
                        <CardHeader className="pb-2 relative">
                          <CardDescription className="flex items-center text-brand-blue">
                            <Calendar size={14} className="mr-2" /> {comunicado.date}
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
              </motion.div>
            </>
          ) : !isAuthenticated ? (
            // Tela de autenticação
            <AdminAuthCheck onAuth={handleAuthentication} />
          ) : (
            // Modo administrativo
            <div>
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 font-montserrat">
                    Gerenciar Comunicados
                  </h1>
                  <p className="text-lg text-gray-600">
                    Adicione, edite ou remova comunicados
                  </p>
                </div>
                <Button variant="outline" onClick={() => setIsAdminMode(false)}>
                  Voltar à Visualização
                </Button>
              </div>
              
              <ComunicadosAdmin
                comunicados={comunicados}
                onAdd={handleAddComunicado}
                onEdit={handleEditComunicado}
                onDelete={handleDeleteComunicado}
              />
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Comunicados;
