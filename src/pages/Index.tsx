
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import HeroSection from "@/components/home/HeroSection";
import ServicesCards from "@/components/home/ServicesCards";
import AlertSection from "@/components/home/AlertSection";
import DownloadSection from "@/components/home/DownloadSection";
import NewsSection from "@/components/home/NewsSection";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section with Banner */}
        <HeroSection />
        
        {/* Alert Section */}
        <section className="section-container">
          <AlertSection />
        </section>
        
        {/* Services Highlight */}
        <section className="section-container bg-gray-50">
          <h2 className="section-title text-center mb-8">Nossos Serviços</h2>
          <ServicesCards />
          <div className="mt-10 text-center">
            <Button asChild>
              <Link to="/servicos">Ver todos os serviços</Link>
            </Button>
          </div>
        </section>
        
        {/* About Section */}
        <section className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="section-title">Sobre a DIAGNOSTIC</h2>
              <p className="mb-4">
                Com mais de 25 anos de experiência, a DIAGNOSTIC é referência em diagnóstico veterinário,
                oferecendo um extenso portfólio de exames laboratoriais e diagnósticos por imagem para animais de companhia e produção.
              </p>
              <p className="mb-4">
                Nossa equipe técnica é formada por médicos veterinários, biólogos e farmacêuticos com
                especialização nas diversas áreas de atuação, garantindo resultados precisos e confiáveis.
              </p>
              <Button variant="outline" className="mt-2" asChild>
                <Link to="/empresa">Conheça nossa história</Link>
              </Button>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1465379944081-7f47de8d74ac" 
                alt="Laboratório DIAGNOSTIC" 
                className="w-full h-auto"
              />
            </div>
          </div>
        </section>
        
        {/* Requisições Section */}
        <section className="section-container bg-gray-50">
          <DownloadSection />
        </section>
        
        {/* News Section */}
        <section className="section-container">
          <NewsSection />
        </section>
        
        {/* CTA Section */}
        <section className="py-16 bg-brand-blue text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4 font-montserrat">Pronto para começar?</h2>
            <p className="mb-8 max-w-2xl mx-auto">
              Acesse agora mesmo os resultados online ou entre em contato conosco para saber mais sobre nossos serviços de diagnóstico veterinário.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
              <Button className="bg-white text-brand-blue hover:bg-gray-100" asChild size="lg">
                <Link to="/resultados">Acessar Resultados</Link>
              </Button>
              <Button className="bg-brand-red hover:bg-red-700" asChild size="lg">
                <Link to="/contato">Entre em Contato</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
