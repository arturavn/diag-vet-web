
import { motion } from "framer-motion";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Empresa = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32">
        <div className="container mx-auto px-4">
          <motion.div 
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-montserrat">A Empresa</h1>
              <div className="w-24 h-1 bg-brand-blue mx-auto"></div>
            </div>

            <div className="space-y-8 text-lg text-gray-700 leading-relaxed">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                O Laboratório Diagnostic foi idealizado para inovar e modernizar os setores de análises clínicas laboratoriais em veterinária, sempre buscando o comprometimento no atendimento aos seus clientes, com as boas práticas profissionais e com a qualidade dos seus ensaios, sempre realizados de acordo com os métodos estabelecidos e requisitos dos clientes e, a excelência no controle de qualidade, saúde e bem estar dos animais.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                O Laboratório Diagnostic sempre prezará pela padronização de metodologias analíticas, melhoria do gerenciamento de ações preventivas e corretivas, a otimização, bem como a satisfação dos clientes através da prestação de um serviço de alta qualidade, garantindo aos seus usuários credibilidade, imparcialidade e confiabilidade em seus resultados.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                O Laboratório Diagnostic tem política e procedimentos para assegurar a confiabilidade e proteção das informações confidenciais de seus clientes e não se envolve em quaisquer atividades que possam diminuir a confiança na sua competência, imparcialidade e integridade operacional.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                Nossa experiência em ensaios laboratoriais nos permite realizar mais de 100 análises distintas, pois contamos com uma equipe qualificada, especializada e equipamentos avançados com tecnologia de ponta. Os preços são competitivos, uma vez que orientamos nossos clientes na escolha do exame correto e programa sanitário específico e mais econômico, com a garantia de eficiência total ao seu dispor, pois no Diagnostic, temos veterinários em tempo integral para um atendimento mais direcionado e especializado.
              </motion.p>

              <motion.div
                className="grid md:grid-cols-2 gap-8 mt-12"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="bg-blue-50 p-8 rounded-xl">
                  <h2 className="text-2xl font-bold text-brand-blue mb-4 font-montserrat">Nossa Visão</h2>
                  <p className="text-gray-700">
                    Ser referência em qualidade, inovação, gestão e competitividade, ampliando a esfera de atuação e relacionamento com nossos parceiros.
                  </p>
                </div>

                <div className="bg-green-50 p-8 rounded-xl">
                  <h2 className="text-2xl font-bold text-green-700 mb-4 font-montserrat">Nossa Missão</h2>
                  <p className="text-gray-700">
                    Assegurar excelência nos ensaios, incessante busca de exatidão nos resultados, qualidade dos serviços com capacitação permanente, saúde e o bem estar dos animais.
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Empresa;
