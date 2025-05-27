import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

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

  const navItems = [
    { 
      label: "Home", 
      path: "/" 
    },
    { 
      label: "Empresa", 
      path: "/empresa",
      children: [
        { label: "Quem somos", path: "/empresa#quem-somos" },
        { label: "Missão e valores", path: "/empresa#missao" },
        { label: "Estrutura", path: "/empresa#estrutura" },
        { label: "Equipe técnica", path: "/empresa#equipe" }
      ]
    },
    { 
      label: "Exames", 
      path: "/exames",
      children: [
        { label: "Lista de exames", path: "/exames" },
        { label: "Categorias", path: "/exames/categorias" },
        { label: "Instruções", path: "/exames/instrucoes" }
      ]
    },
    { 
      label: "Serviços", 
      path: "/servicos",
      children: [
        { label: "Cadastro de clínicas", path: "/servicos#cadastro-clinicas" },
        { label: "Cadastro de clientes", path: "/servicos#cadastro-clientes" },
        { label: "Coleta de material", path: "/servicos#coleta" },
        { label: "Assessoria científica", path: "/servicos#assessoria" }
      ]
    },
    { 
      label: "Comunicados", 
      path: "/comunicados" 
    },
    { 
      label: "Requisições", 
      path: "/requisicoes" 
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
          <Link 
            to="/resultados" 
            className="flex items-center px-6 py-1.5 bg-green-500 hover:bg-green-600 text-white rounded-full transition-all duration-300 font-medium text-sm"
          >
            <span>Área de Resultados</span>
          </Link>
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
          <div className="hidden lg:block">
            <NavigationMenu className="relative">
              <NavigationMenuList className="flex gap-2">
                {navItems.map((item) => (
                  <NavigationMenuItem key={item.label}>
                    {item.children ? (
                      <>
                        <NavigationMenuTrigger 
                          className={`text-base font-medium ${
                            location.pathname.startsWith(item.path) 
                              ? 'text-brand-blue' 
                              : 'text-gray-700'
                          }`}
                        >
                          {item.label}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent>
                          <ul className="grid w-[220px] gap-1 p-3">
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    to={child.path}
                                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
                                  >
                                    <div className="text-sm font-medium">{child.label}</div>
                                  </Link>
                                </NavigationMenuLink>
                              </li>
                            ))}
                          </ul>
                        </NavigationMenuContent>
                      </>
                    ) : (
                      <Link
                        to={item.path}
                        className={`flex h-10 w-max items-center justify-center rounded-md px-4 py-2 text-base font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground ${
                          location.pathname === item.path ? 'text-brand-blue' : 'text-gray-700'
                        }`}
                      >
                        {item.label}
                      </Link>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>
          
          <div className="hidden lg:flex items-center space-x-3">
            <Button 
              className="bg-brand-red hover:bg-red-600 text-white rounded-full px-6 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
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
                    <div key={item.label} className="py-1">
                      {item.children ? (
                        <div>
                          <button
                            onClick={() => {
                              const element = document.getElementById(`mobile-menu-${item.label}`);
                              if (element) {
                                element.classList.toggle("hidden");
                              }
                            }}
                            className="flex items-center justify-between w-full py-3 px-3 rounded-lg bg-gray-50 text-gray-800 font-medium my-1"
                          >
                            {item.label}
                            <ChevronDown className="h-4 w-4 transition-transform duration-300" />
                          </button>
                          
                          <div id={`mobile-menu-${item.label}`} className="hidden pl-4 space-y-1 mt-1 mb-3">
                            {item.children.map((child) => (
                              <Link
                                key={child.label}
                                to={child.path}
                                className="block py-2.5 px-3 rounded-lg hover:bg-gray-50 text-gray-600"
                                onClick={() => setIsOpen(false)}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </div>
                        </div>
                      ) : (
                        <Link
                          to={item.path}
                          className="block py-3 px-3 rounded-lg hover:bg-gray-50 text-gray-800 font-medium my-1"
                          onClick={() => setIsOpen(false)}
                        >
                          {item.label}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
                
                <div className="mt-auto space-y-4">
                  <div className="flex justify-center">
                    <Link 
                      to="/resultados" 
                      className="flex items-center justify-center w-full py-3 px-4 bg-green-500 hover:bg-green-600 text-white rounded-lg shadow-md transition-all duration-300"
                      onClick={() => setIsOpen(false)}
                    >
                      Acessar Resultados
                    </Link>
                  </div>
                  
                  <div className="flex justify-center">
                    <Button 
                      className="w-full bg-brand-red hover:bg-red-600 rounded-lg shadow-md" 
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
