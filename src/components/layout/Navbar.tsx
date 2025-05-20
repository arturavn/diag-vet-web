
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown, Search, User } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const toggleDropdown = (key: string) => {
    if (activeDropdown === key) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(key);
    }
  };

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
    <header className={`w-full fixed top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-transparent'}`}>
      {/* Top bar with access to results */}
      <div className="bg-brand-blue text-white py-3">
        <div className="container mx-auto flex justify-between items-center px-4">
          <div className="flex items-center space-x-4">
            <span className="hidden md:inline-block text-sm">Central de Atendimento: (11) 1234-5678</span>
          </div>
          <div className="flex items-center space-x-2">
            <Link 
              to="/resultados" 
              className="flex items-center px-4 py-2 bg-white text-brand-blue rounded-md hover:bg-gray-100 transition font-medium text-sm"
            >
              <User size={16} className="mr-2" /> Área de Resultados
            </Link>
          </div>
        </div>
      </div>
      
      {/* Main navigation */}
      <nav className={`container mx-auto transition-all duration-300 ${isScrolled ? 'py-3' : 'py-4'}`}>
        <div className="flex items-center justify-between px-4">
          {/* Logo */}
          <Link to="/" className="flex items-center z-20">
            <img 
              src="/lovable-uploads/f1e363d8-afaf-4a1b-b7aa-bb682e955c9c.png" 
              alt="DIAGNOSTIC Logo" 
              className={`transition-all duration-300 ${isScrolled ? 'h-10' : 'h-14'}`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative group">
                {item.children ? (
                  <div className="relative">
                    <button 
                      onClick={() => toggleDropdown(item.label)}
                      className={`flex items-center px-3 py-2 rounded hover:bg-gray-100 font-medium transition-colors ${
                        activeDropdown === item.label || location.pathname.startsWith(item.path) 
                          ? 'text-brand-blue' 
                          : 'text-gray-700'
                      }`}
                    >
                      {item.label}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </button>
                    <div className={`absolute left-0 mt-1 w-56 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 focus:outline-none transition-all transform origin-top-left
                      ${activeDropdown === item.label ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`}
                    >
                      <div className="py-1">
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.path}
                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                            onClick={() => setActiveDropdown(null)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.path}
                    className={`px-3 py-2 rounded hover:bg-gray-100 font-medium transition-colors ${
                      location.pathname === item.path ? 'text-brand-blue' : 'text-gray-700'
                    }`}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            <Button className="bg-brand-red hover:bg-red-700 ml-3">
              <Link to="/contato" className="text-white">Fale Conosco</Link>
            </Button>
          </div>
          
          {/* Search button - desktop */}
          <div className="hidden md:flex items-center">
            <button 
              className="p-2 text-gray-500 hover:text-brand-blue transition-colors"
              aria-label="Pesquisar"
            >
              <Search size={20} />
            </button>
          </div>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden z-20 p-2 rounded-md text-gray-700"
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
        <div className={`
          fixed inset-0 bg-white z-10 transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
          md:hidden
        `}>
          <div className="flex flex-col h-full pt-20 pb-6 px-4 overflow-y-auto">
            <div className="space-y-1">
              {navItems.map((item) => (
                <div key={item.label} className="py-1">
                  {item.children ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="flex items-center justify-between w-full py-3 px-2 border-b border-gray-200 text-gray-800 font-medium"
                      >
                        {item.label}
                        <ChevronDown className={`h-4 w-4 transition-transform ${activeDropdown === item.label ? 'rotate-180' : ''}`} />
                      </button>
                      
                      <div className={`pl-4 space-y-1 transition-all duration-200 ${activeDropdown === item.label ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                        {item.children.map((child) => (
                          <Link
                            key={child.label}
                            to={child.path}
                            className="block py-2 text-gray-600"
                            onClick={() => { setIsOpen(false); setActiveDropdown(null); }}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      to={item.path}
                      className="block py-3 px-2 border-b border-gray-200 text-gray-800 font-medium"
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
                  className="flex items-center justify-center w-full py-3 px-4 bg-brand-blue text-white rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  <User size={18} className="mr-2" /> Acessar Resultados
                </Link>
              </div>
              
              <div className="flex justify-center">
                <Button 
                  className="w-full bg-brand-red hover:bg-red-700" 
                  onClick={() => setIsOpen(false)}
                  asChild
                >
                  <Link to="/contato">Fale Conosco</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
