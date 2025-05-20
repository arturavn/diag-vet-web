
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
        { label: "Logística", path: "/servicos#logistica" },
        { label: "Atendimento a clínicas", path: "/servicos#clinicas" },
        { label: "Consultoria técnica", path: "/servicos#consultoria" }
      ]
    },
    { 
      label: "Comunicados", 
      path: "/comunicados" 
    },
    { 
      label: "Requisições", 
      path: "/requisicoes" 
    },
    { 
      label: "Contato", 
      path: "/contato" 
    }
  ];

  return (
    <header 
      className={`w-full fixed top-0 z-50 transition-all duration-500 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
      }`}
    >
      {/* Top bar with access to results */}
      <div className="bg-gradient-to-r from-brand-blue to-blue-700 text-white py-2.5">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="flex items-center space-x-4">
            <span className="hidden md:inline-block text-sm font-medium">Central de Atendimento: (11) 1234-5678</span>
          </div>
          <Link 
            to="/resultados" 
            className="flex items-center px-4 py-1.5 bg-white/20 hover:bg-white/30 text-white rounded-full backdrop-blur-sm transition-all duration-300 font-medium text-sm group"
          >
            <span className="mr-2 relative overflow-hidden">
              <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Área de</span>
              <span className="absolute top-0 left-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">Acessar</span>
            </span>
            <span className="relative overflow-hidden">
              <span className="inline-block transition-transform duration-300 group-hover:-translate-y-full">Resultados</span>
              <span className="absolute top-0 left-0 transition-transform duration-300 translate-y-full group-hover:translate-y-0">Agora</span>
            </span>
          </Link>
        </div>
      </div>
      
      {/* Main navigation */}
      <nav className={`container mx-auto transition-all duration-300 ${isScrolled ? 'py-2' : 'py-3'}`}>
        <div className="flex items-center justify-between px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center z-20 relative group">
            <img 
              src="/lovable-uploads/f1e363d8-afaf-4a1b-b7aa-bb682e955c9c.png" 
              alt="DIAGNOSTIC Logo" 
              className={`transition-all duration-500 ${isScrolled ? 'h-10' : 'h-14'} transform group-hover:scale-105`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavigationMenu className="relative">
              <NavigationMenuList className="flex gap-1">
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
                          <ul className="grid w-[200px] gap-1 p-2">
                            {item.children.map((child) => (
                              <li key={child.label}>
                                <NavigationMenuLink asChild>
                                  <Link
                                    to={child.path}
                                    className="block select-none space-y-1 rounded-md p-2.5 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground"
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
          
          <div className="hidden md:flex items-center space-x-3">
            <Button 
              className="bg-brand-red hover:bg-red-600 text-white rounded-full px-6 shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              asChild
            >
              <Link to="/contato">Fale Conosco</Link>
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
            className="md:hidden z-20 p-2 rounded-full bg-gray-50 text-gray-700 hover:bg-gray-100 transition-colors"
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
              className="fixed inset-0 bg-white z-10 md:hidden"
            >
              <div className="flex flex-col h-full pt-20 pb-6 px-4 overflow-y-auto">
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
                      className="flex items-center justify-center w-full py-3 px-4 bg-brand-blue text-white rounded-lg shadow-md"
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
                      <Link to="/contato">Fale Conosco</Link>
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
