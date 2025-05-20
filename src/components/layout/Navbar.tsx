
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (key: string) => {
    if (activeDropdown === key) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(key);
    }
  };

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
    <div className="w-full shadow-md bg-white sticky top-0 z-50">
      {/* Top bar with logo */}
      <div className="bg-brand-blue text-white p-2">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex-1"></div>
          <Button variant="link" className="text-white hover:text-white hover:underline">
            <Link to="/resultados">Acessar Resultados</Link>
          </Button>
        </div>
      </div>
      
      <nav className="container mx-auto flex flex-wrap items-center justify-between p-4">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img 
            src="/lovable-uploads/f1e363d8-afaf-4a1b-b7aa-bb682e955c9c.png" 
            alt="DIAGNOSTIC Logo" 
            className="h-10 md:h-12"
          />
        </Link>

        {/* Mobile menu button */}
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-md text-brand-blue hover:bg-gray-100"
        >
          {isOpen ? (
            <X className="block h-6 w-6" />
          ) : (
            <Menu className="block h-6 w-6" />
          )}
        </button>

        {/* Navigation Items */}
        <div className={`${isOpen ? 'block' : 'hidden'} w-full md:flex md:items-center md:w-auto md:justify-end`}>
          <ul className="md:flex md:flex-row md:items-center md:space-x-4 pt-4 md:pt-0">
            {navItems.map((item) => (
              <li key={item.label} className="relative group mb-2 md:mb-0">
                {item.children ? (
                  <div className="relative">
                    <button 
                      onClick={() => toggleDropdown(item.label)}
                      className="flex items-center text-brand-blue px-3 py-2 rounded hover:bg-gray-100 w-full md:w-auto focus:outline-none font-montserrat"
                    >
                      {item.label}
                      <ChevronDown className="ml-1 h-4 w-4" />
                    </button>
                    <div className={`${activeDropdown === item.label ? 'block' : 'hidden'} md:absolute md:left-0 md:mt-0 md:group-hover:block md:hidden bg-white shadow-lg rounded-md py-2 mt-2 w-full md:w-48 z-50`}>
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.path}
                          className="block px-4 py-2 text-sm hover:bg-gray-100 text-gray-800"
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
                    className="text-brand-blue hover:bg-gray-100 px-3 py-2 rounded block md:inline-block font-montserrat"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Button className="bg-brand-red hover:bg-red-700 text-white mt-4 md:mt-0 w-full md:w-auto">
                <Link to="/contato">Fale Conosco</Link>
              </Button>
            </li>
          </ul>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
