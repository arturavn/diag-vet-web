
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hero-section">
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            currentSlide === index ? "opacity-100" : "opacity-0"
          }`}
          style={{
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${slide.imageUrl})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        ></div>
      ))}

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-2xl text-white">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 animate-fade-in font-montserrat">
            {slides[currentSlide].title}
          </h1>
          <p className="text-lg mb-6 animate-fade-in">
            {slides[currentSlide].description}
          </p>
          <Button asChild className="bg-brand-red hover:bg-red-700 animate-fade-in">
            <Link to={slides[currentSlide].buttonLink}>
              {slides[currentSlide].buttonText}
            </Link>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full ${
              currentSlide === index ? "bg-white" : "bg-white/50"
            }`}
            aria-label={`Slide ${index + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default HeroSection;
