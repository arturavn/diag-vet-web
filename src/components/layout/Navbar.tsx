
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleServicesClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === '/') {
      // Se estamos na página inicial, rolar para a seção de serviços
      const servicesSection = document.querySelector('#servicos');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Se estamos em outra página, navegar para a página inicial e depois rolar
      navigate('/');
      setTimeout(() => {
        const servicesSection = document.querySelector('#servicos');
        if (servicesSection) {
          servicesSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    setIsOpen(false);
  };

  const handleSobreClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === '/') {
      // Se estamos na página inicial, rolar para a seção sobre
      const aboutSection = document.querySelector('#sobre');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Se estamos em outra página, navegar para a página inicial e depois rolar
      navigate('/');
      setTimeout(() => {
        const aboutSection = document.querySelector('#sobre');
        if (aboutSection) {
          aboutSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    setIsOpen(false);
  };

  const handleFormulariosClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (location.pathname === '/') {
      // Se estamos na página inicial, rolar para a seção de formulários
      const formulariosSection = document.querySelector('#formularios');
      if (formulariosSection) {
        formulariosSection.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      // Se estamos em outra página, navegar para a página inicial e depois rolar
      navigate('/');
      setTimeout(() => {
        const formulariosSection = document.querySelector('#formularios');
        if (formulariosSection) {
          formulariosSection.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
    setIsOpen(false);
  };

  const navItems = [
    { 
      label: "Home", 
      path: "/" 
    },
    { 
      label: "Sobre", 
      onClick: handleSobreClick
    },
    { 
      label: "Serviços", 
      onClick: handleServicesClick
    },
    { 
      label: "Empresa", 
      path: "/empresa"
    },
    { 
      label: "Exames", 
      path: "/exames"
    },
    { 
      label: "Formulários e Requisições", 
      onClick: handleFormulariosClick
    }
  ];

  return (
    <header 
      className={`w-full fixed top-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      {/* Top bar with access to results */}
      <div className="bg-gray-200 text-gray-700 py-2.5">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium">Central de Atendimento: (61) 99649-0628</span>
          </div>
          <div className="flex items-center space-x-3">
            <a 
              href="https://diagnostic.meuresultado.com.br/login.asp"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-6 py-1.5 bg-green-500 hover:bg-green-600 text-white rounded-full transition-all duration-300 font-medium text-sm"
            >
              <span>Área de Resultados</span>
            </a>
            <a 
              href="https://sgqsistemas.com.br/diagnostic/login.php?MSG=9"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center px-6 py-1.5 bg-blue-500 hover:bg-blue-600 text-white rounded-full transition-all duration-300 font-medium text-sm"
            >
              <span>Requisição AIE/MORMO</span>
            </a>
          </div>
        </div>
      </div>
      
      {/* Main navigation */}
      <nav className={`bg-white w-full transition-all duration-300 ${isScrolled ? 'py-2' : 'py-3'} border-b border-gray-100`}>
        <div className="container mx-auto flex items-center justify-between px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center z-20 relative group">
            <img 
              src="/lovable-uploads/c9f19c25-abbe-4074-a54d-5594db7911b0.png" 
              alt="DIAGNOSTIC Logo" 
              className={`transition-all duration-500 ${isScrolled ? 'h-10' : 'h-14'} transform group-hover:scale-105`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              item.path ? (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`text-base font-medium transition-colors hover:text-brand-blue ${
                    location.pathname === item.path ? 'text-brand-blue' : 'text-gray-700'
                  }`}
                >
                  {item.label}
                </Link>
              ) : (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className="text-base font-medium transition-colors hover:text-brand-blue text-gray-700"
                >
                  {item.label}
                </button>
              )
            ))}
          </div>
          
          <div className="hidden lg:flex items-center space-x-3">
            <Button 
              className="bg-gray-400 hover:bg-gray-500 text-white rounded-full px-6 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              asChild
            >
              <a href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre o DIAGNOSTIC.">Fale Conosco</a>
            </Button>
            <button 
              className="p-2 text-gray-500 hover:text-brand-blue transition-colors rounded-full hover:bg-gray-100"
              aria-label="Pesquisar"
            >
              <Search size={20} />
            </button>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden z-20 p-2 rounded-full bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors"
            aria-expanded={isOpen}
            aria-label="Menu principal"
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, x: "100%" }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: "100%" }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="fixed inset-0 bg-white z-10 lg:hidden pt-24"
            >
              <div className="flex flex-col h-full py-6 px-4 overflow-y-auto">
                <div className="space-y-1">
                  {navItems.map((item) => (
                    item.path ? (
                      <Link
                        key={item.label}
                        to={item.path}
                        className="block py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-800 font-medium my-1"
                        onClick={() => setIsOpen(false)}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <button
                        key={item.label}
                        onClick={item.onClick}
                        className="block w-full text-left py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-800 font-medium my-1"
                      >
                        {item.label}
                      </button>
                    )
                  ))}
                </div>
                
                <div className="mt-auto space-y-4">
                  <div className="flex justify-center">
                    <a 
                      href="https://diagnostic.meuresultado.com.br/login.asp"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-3 px-4 bg-green-500 hover:bg-green-600 text-white rounded-lg shadow-md transition-all duration-300"
                      onClick={() => setIsOpen(false)}
                    >
                      Acessar Resultados
                    </a>
                  </div>
                  
                  <div className="flex justify-center">
                    <a 
                      href="https://sgqsistemas.com.br/diagnostic/login.php?MSG=9"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center w-full py-3 px-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg shadow-md transition-all duration-300"
                      onClick={() => setIsOpen(false)}
                    >
                      Requisição AIE/MORMO
                    </a>
                  </div>
                  
                  <div className="flex justify-center">
                    <Button 
                      className="w-full bg-gray-400 hover:bg-gray-500 rounded-lg shadow-md" 
                      onClick={() => setIsOpen(false)}
                      asChild
                    >
                      <a href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre o DIAGNOSTIC.">Fale Conosco</a>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
};

export default Navbar;
