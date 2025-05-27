
import { motion } from "framer-motion";
import { Microscope, FlaskConical, TestTube, Heart } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Exames = () => {
  const exames = [
    { nome: "Análise de Água", icon: TestTube },
    { nome: "Análise de Leite", icon: FlaskConical },
    { nome: "Anatomia Patológica", icon: Microscope },
    { nome: "Bioquímica – Enzimas", icon: TestTube },
    { nome: "Bioquímica – Substratos/Eletrólitos/Outro", icon: FlaskConical },
    { nome: "Coagulograma", icon: Heart },
    { nome: "Biologia Molecular", icon: Microscope },
    { nome: "Exclusividade Diagnostic", icon: TestTube },
    { nome: "Hematologia", icon: Heart },
    { nome: "Hormônios / Dosagens", icon: FlaskConical },
    { nome: "Imunologia", icon: Microscope },
    { nome: "Micologia", icon: TestTube },
    { nome: "Microbiologia", icon: FlaskConical },
    { nome: "Parasitologia", icon: Microscope },
    { nome: "Teste alérgico", icon: Heart },
    { nome: "Toxicologia", icon: TestTube },
    { nome: "Urinálise", icon: FlaskConical },
    { nome: "Vacina Autógena", icon: Microscope },
    { nome: "Outros exames", icon: TestTube },
    { nome: "PERFIL", icon: Heart }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-montserrat">Exames</h1>
            <div className="w-24 h-1 bg-brand-blue mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferecemos uma ampla gama de exames laboratoriais com mais de 100 análises distintas para atender todas as necessidades veterinárias.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {exames.map((exame, index) => {
              const IconComponent = exame.icon;
              return (
                <motion.div
                  key={exame.nome}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group hover:-translate-y-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-blue/20 transition-colors">
                      <IconComponent className="w-8 h-8 text-brand-blue" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 font-montserrat">
                      {exame.nome}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Análise especializada com equipamentos de última geração
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="bg-gradient-to-r from-brand-blue to-blue-700 text-white p-8 rounded-2xl text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h2 className="text-2xl font-bold mb-4 font-montserrat">Precisa de mais informações?</h2>
            <p className="text-lg mb-6 opacity-90">
              Nossa equipe está pronta para orientá-lo na escolha do exame correto
            </p>
            <a 
              href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre os exames do DIAGNOSTIC."
              className="inline-block bg-white text-brand-blue px-8 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors"
            >
              Fale Conosco
            </a>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Exames;
