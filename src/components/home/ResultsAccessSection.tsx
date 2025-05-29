import React from "react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { User, FileText, Laptop, Clock, ArrowRight } from "lucide-react";

const ResultsAccessSection = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-24 bg-gradient-to-br from-blue-50 via-white to-blue-50">
      <motion.div 
        className="container mx-auto px-4"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={container}
      >
        <div className="max-w-5xl mx-auto">
          <motion.div className="text-center mb-16" variants={item}>
            <span className="inline-block mb-3 px-4 py-1.5 bg-blue-100 text-brand-blue rounded-full text-sm font-medium">
              Resultados Digitais
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 font-montserrat">
              Acesso <span className="text-brand-blue">Rápido</span> e <span className="text-brand-blue">Seguro</span>
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Disponibilizamos seus resultados de forma ágil, segura e eficiente.
              Acesse nossa plataforma digital ou baixe nosso app.
            </p>
          </motion.div>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
            variants={container}
          >
            <motion.div variants={item}>
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 h-full border border-gray-100">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 text-brand-blue mb-6">
                  <Laptop size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Plataforma Web</h3>
                <p className="text-gray-600">
                  Acesse todos os seus resultados diretamente do seu computador ou qualquer dispositivo.
                </p>
              </div>
            </motion.div>

            <motion.div variants={item}>
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 h-full border border-gray-100">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 text-brand-blue mb-6">
                  <FileText size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Laudos Completos</h3>
                <p className="text-gray-600">
                  Visualize e baixe laudos detalhados com todas as informações necessárias.
                </p>
              </div>
            </motion.div>

            <motion.div variants={item}>
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 h-full border border-gray-100">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 text-brand-blue mb-6">
                  <Clock size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Agilidade</h3>
                <p className="text-gray-600">
                  Receba notificações automáticas quando seus resultados estiverem prontos.
                </p>
              </div>
            </motion.div>

            <motion.div variants={item}>
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 p-6 h-full border border-gray-100">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-xl bg-gradient-to-br from-blue-100 to-blue-200 text-brand-blue mb-6">
                  <User size={32} />
                </div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900">Acesso Seguro</h3>
                <p className="text-gray-600">
                  Suas informações estão protegidas com nosso sistema de autenticação avançado.
                </p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div variants={item}>
            <div className="bg-gradient-to-r from-brand-blue to-blue-700 rounded-3xl shadow-xl overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="p-8 md:p-12 flex flex-col justify-center text-white">
                  <h3 className="text-2xl md:text-3xl font-bold mb-4 font-montserrat">
                    Acesse seus resultados em poucos cliques
                  </h3>
                  <p className="mb-8 opacity-90 text-lg">
                    Entre na nossa plataforma digital para visualizar seus resultados.
                    Rápido, seguro e com informações detalhadas para você e o veterinário.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Button 
                      size="lg" 
                      className="bg-white text-brand-blue hover:bg-gray-100 rounded-full px-8 py-6 shadow-md"
                      asChild
                    >
                      <a 
                        href="https://diagnostic.meuresultado.com.br/login.asp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-base"
                      >
                        <User className="mr-2 h-5 w-5" />
                        Área do Cliente
                      </a>
                    </Button>
                    <Button 
                      size="lg" 
                      variant="outline" 
                      className="text-white border-white/30 hover:bg-white/10 hover:text-white rounded-full px-8 py-6"
                      asChild
                    >
                      <a 
                        href="https://diagnostic.meuresultado.com.br/login.asp"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-base"
                      >
                        Saiba Mais
                        <ArrowRight className="ml-2 h-5 w-5" />
                      </a>
                    </Button>
                  </div>
                </div>
                <div className="hidden md:block relative h-full min-h-[300px]">
                  <div 
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{ 
                      backgroundImage: `url(https://images.unsplash.com/photo-1586772002345-339f8042a777)`,
                      clipPath: "polygon(15% 0, 100% 0%, 100% 100%, 0% 100%)"
                    }}
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default ResultsAccessSection;
