
import { motion } from "framer-motion";
import { UserPlus, Users, Truck, BookOpen } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Servicos = () => {
  const servicos = [
    {
      titulo: "CADASTRO DE CLÍNICAS",
      descricao: "Processo simplificado para cadastrar sua clínica veterinária em nosso sistema e ter acesso completo aos nossos serviços.",
      icon: UserPlus,
      cor: "bg-blue-500"
    },
    {
      titulo: "CADASTRO DE CLIENTES",
      descricao: "Registre seus clientes de forma rápida e segura, mantendo todas as informações organizadas e acessíveis.",
      icon: Users,
      cor: "bg-green-500"
    },
    {
      titulo: "COLETA DE MATERIAL",
      descricao: "Serviço de coleta especializado com nossa equipe treinada, garantindo a integridade das amostras.",
      icon: Truck,
      cor: "bg-orange-500"
    },
    {
      titulo: "ASSESSORIA CIENTÍFICA",
      descricao: "Suporte técnico especializado com nossa equipe de veterinários para orientação em diagnósticos e tratamentos.",
      icon: BookOpen,
      cor: "bg-purple-500"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-montserrat">Nossos Serviços</h1>
            <div className="w-24 h-1 bg-brand-blue mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferecemos uma gama completa de serviços para facilitar o relacionamento com nossos parceiros e garantir a melhor experiência.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
            {servicos.map((servico, index) => {
              const IconComponent = servico.icon;
              return (
                <motion.div
                  key={servico.titulo}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group hover:-translate-y-2"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className={`${servico.cor} p-8 text-white relative overflow-hidden`}>
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16"></div>
                    <div className="relative z-10">
                      <IconComponent className="w-12 h-12 mb-4" />
                      <h3 className="text-2xl font-bold font-montserrat">
                        {servico.titulo}
                      </h3>
                    </div>
                  </div>
                  <div className="p-8">
                    <p className="text-gray-600 text-lg leading-relaxed mb-6">
                      {servico.descricao}
                    </p>
                    <a 
                      href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre os serviços do DIAGNOSTIC."
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center ${servico.cor} text-white px-6 py-3 rounded-full font-semibold hover:opacity-90 transition-opacity group-hover:shadow-lg`}
                    >
                      Saiba mais
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="bg-gray-50 p-12 rounded-2xl text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6 font-montserrat">
              Precisa de Ajuda?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Nossa equipe está sempre disponível para auxiliar você em qualquer dúvida sobre nossos serviços. 
              Entre em contato e descubra como podemos ajudar sua clínica.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre os serviços do DIAGNOSTIC."
                target="_blank"
                rel="noopener noreferrer"
                className="bg-brand-blue text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
              >
                Fale Conosco via WhatsApp
              </a>
              <a 
                href="tel:+5561996490628"
                className="border-2 border-brand-blue text-brand-blue px-8 py-4 rounded-full font-semibold hover:bg-brand-blue hover:text-white transition-colors"
              >
                Ligar: (61) 99649-0628
              </a>
            </div>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Servicos;
