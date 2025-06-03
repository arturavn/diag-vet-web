import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import HeroSection from "@/components/home/HeroSection";
import ServicesCards from "@/components/home/ServicesCards";
import AlertSection from "@/components/home/AlertSection";
import DownloadSection from "@/components/home/DownloadSection";
import NewsSection from "@/components/home/NewsSection";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ResultsAccessSection from "@/components/home/ResultsAccessSection";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        {/* Hero Section with Banner */}
        <HeroSection />
        
        {/* Alert Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <AlertSection />
          </div>
        </section>

        {/* Results Access Section */}
        <ResultsAccessSection />
        
        {/* Services Highlight */}
        <section id="servicos" className="py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <motion.div 
              className="text-center mb-16"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <span className="inline-block mb-3 px-4 py-1.5 bg-blue-100 text-brand-blue rounded-full text-sm font-medium">
                Nossa Expertise
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-montserrat">Nossos Serviços</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Oferecemos uma ampla gama de serviços de diagnóstico veterinário para animais de companhia e produção
              </p>
            </motion.div>
            
            <ServicesCards />
            
            <motion.div 
              className="mt-16 text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Button 
                variant="default" 
                size="lg" 
                className="bg-brand-blue hover:bg-blue-700 rounded-full px-8 py-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5" 
                asChild
              >
                <Link to="/servicos" className="text-base flex items-center">
                  Ver todos os serviços
                  <ArrowRight size={18} className="ml-2" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>
        
        {/* About Section */}
        <section id="sobre" className="py-24">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <motion.div 
                className="order-2 md:order-1"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <span className="inline-block mb-3 px-4 py-1.5 bg-blue-100 text-brand-blue rounded-full text-sm font-medium">
                  Quem Somos
                </span>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-montserrat">Sobre a DIAGNOSTIC</h2>
                <p className="mb-6 text-gray-600 text-lg">
                  Com mais de 25 anos de experiência, a DIAGNOSTIC é referência em diagnóstico veterinário,
                  oferecendo um extenso portfólio de exames laboratoriais e diagnósticos por imagem para animais de companhia e produção.
                </p>
                <p className="mb-8 text-gray-600 text-lg">
                  Nossa equipe técnica é formada por médicos veterinários, biólogos e farmacêuticos com
                  especialização nas diversas áreas de atuação, garantindo resultados precisos e confiáveis.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button 
                    variant="default" 
                    className="bg-brand-blue hover:bg-blue-700 rounded-full px-6 shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5" 
                    asChild
                  >
                    <Link to="/empresa" className="flex items-center">
                      Conheça nossa história
                      <ArrowRight size={16} className="ml-2" />
                    </Link>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-brand-blue text-brand-blue hover:bg-brand-blue/10 rounded-full" 
                    asChild
                  >
                    <Link to="/empresa#equipe">Conheça nossa equipe</Link>
                  </Button>
                </div>
              </motion.div>
              
              <motion.div 
                className="order-1 md:order-2"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
              >
                <div className="rounded-3xl overflow-hidden shadow-xl h-full">
                  <img 
                    src="https://images.unsplash.com/photo-1465379944081-7f47de8d74ac" 
                    alt="Laboratório DIAGNOSTIC" 
                    className="w-full h-[350px] md:h-[450px] object-cover hover:scale-105 transition-transform duration-1000"
                  />
                </div>
              </motion.div>
            </div>
          </div>
        </section>
        
        {/* Requisições Section */}
        <section id="formularios" className="py-24 bg-gray-50">
          <div className="container mx-auto px-4">
            <DownloadSection />
          </div>
        </section>
        
        {/* News Section */}
        <section className="py-24">
          <div className="container mx-auto px-4">
            <NewsSection />
          </div>
        </section>
        
        {/* CTA Section */}
        <section className="bg-gradient-to-r from-brand-blue to-blue-700 text-white py-28">
          <div className="container mx-auto px-4">
            <motion.div 
              className="max-w-3xl mx-auto text-center"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-montserrat">
                Pronto para começar?
              </h2>
              <p className="mb-10 text-xl opacity-90 max-w-2xl mx-auto">
                Acesse agora mesmo os resultados online ou entre em contato conosco para 
                saber mais sobre nossos serviços de diagnóstico veterinário.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-6 max-w-md mx-auto">
                <Button 
                  className="bg-white text-brand-blue hover:bg-gray-100 rounded-full px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1" 
                  asChild
                  size="lg"
                >
                  <a 
                    href="https://diagnostic.meuresultado.com.br/login.asp"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base"
                  >
                    Acessar Resultados
                  </a>
                </Button>
                <Button 
                  className="bg-gray-700 hover:bg-gray-800 rounded-full px-8 py-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1" 
                  asChild
                  size="lg"
                >
                  <a href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre o DIAGNOSTIC." className="text-base">Entre em Contato</a>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
