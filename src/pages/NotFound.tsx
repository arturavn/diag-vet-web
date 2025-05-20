
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-grow flex items-center justify-center bg-gray-50 py-12">
        <div className="text-center px-4">
          <div className="mb-8">
            <h1 className="text-brand-blue text-6xl font-bold mb-4 font-montserrat">404</h1>
            <img 
              src="https://images.unsplash.com/photo-1501286353178-1ec881214838" 
              alt="Página não encontrada" 
              className="mx-auto w-64 h-64 object-cover rounded-lg mb-6"
            />
            <p className="text-xl text-gray-700 mb-6">
              Ops! A página que você está procurando não foi encontrada.
            </p>
            <p className="text-gray-500 mb-8">
              A página pode ter sido movida, excluída ou talvez nunca tenha existido.
            </p>
          </div>
          
          <Button asChild size="lg">
            <Link to="/">Voltar para a página inicial</Link>
          </Button>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default NotFound;
