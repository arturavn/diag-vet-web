
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

interface SlideProps {
  imageUrl: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

const slides: SlideProps[] = [
  {
    imageUrl: "https://images.unsplash.com/photo-1582562124811-c09040d0a901",
    title: "Diagnóstico de Excelência para seu Pet",
    description: "Contamos com tecnologia de ponta e equipe especializada para oferecer o melhor diagnóstico veterinário",
    buttonText: "Conheça nossos serviços",
    buttonLink: "/servicos",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1485833077593-4278bba3f11f",
    title: "Coleta e Logística Nacional",
    description: "Atendemos todo o Brasil com nossa rede de logística especializada em amostras veterinárias",
    buttonText: "Saiba como enviar",
    buttonLink: "/servicos#logistica",
  },
  {
    imageUrl: "https://images.unsplash.com/photo-1535268647677-300dbf3d78d1",
    title: "Resultados Rápidos e Precisos",
    description: "Acesse os resultados dos exames do seu pet online com facilidade e segurança",
    buttonText: "Acessar Resultados",
    buttonLink: "/resultados",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        setIsAnimating(false);
      }, 500);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Background Slides */}
      {slides.map((slide, index) => (
        <motion.div
          key={index}
          className="absolute inset-0 z-0"
          initial={false}
          animate={{ 
            opacity: currentSlide === index ? 1 : 0,
            scale: currentSlide === index ? 1 : 1.1
          }}
          transition={{ 
            opacity: { duration: 0.8 },
            scale: { duration: 8 }
          }}
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.6)), url(${slide.imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      ))}

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl text-white">
          <motion.h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight font-montserrat"
            key={slides[currentSlide].title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {slides[currentSlide].title}
          </motion.h1>
          <motion.p 
            className="text-lg md:text-xl mb-8 opacity-90"
            key={`p-${slides[currentSlide].title}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {slides[currentSlide].description}
          </motion.p>
          <motion.div
            key={`button-${slides[currentSlide].title}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Button
              asChild
              className="bg-brand-red hover:bg-red-600 rounded-full text-white py-6 px-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-base"
            >
              <Link to={slides[currentSlide].buttonLink} className="flex items-center">
                {slides[currentSlide].buttonText}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Pagination */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center space-x-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setIsAnimating(true);
              setTimeout(() => {
                setCurrentSlide(index);
                setIsAnimating(false);
              }, 300);
            }}
            className={`w-12 h-1.5 rounded-full transition-all duration-300 ${
              currentSlide === index ? "bg-white w-20" : "bg-white/50"
            }`}
            aria-label={`Slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
