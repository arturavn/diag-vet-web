
import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <img 
              src="/lovable-uploads/f1e363d8-afaf-4a1b-b7aa-bb682e955c9c.png" 
              alt="DIAGNOSTIC Logo" 
              className="h-14 bg-white px-3 py-2 rounded mb-4"
            />
            <p className="text-sm mb-4">
              Centro de Diagnóstico Veterinário com mais de 25 anos de experiência em 
              análises laboratoriais e diagnóstico por imagem para animais.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gray-300" aria-label="Facebook">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-gray-300" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-gray-300" aria-label="Youtube">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 font-montserrat">Links Rápidos</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:underline">Home</Link>
              </li>
              <li>
                <Link to="/empresa" className="hover:underline">Empresa</Link>
              </li>
              <li>
                <Link to="/exames" className="hover:underline">Exames</Link>
              </li>
              <li>
                <Link to="/servicos" className="hover:underline">Serviços</Link>
              </li>
              <li>
                <Link to="/comunicados" className="hover:underline">Comunicados</Link>
              </li>
              <li>
                <Link to="/requisicoes" className="hover:underline">Requisições</Link>
              </li>
              <li>
                <Link to="/contato" className="hover:underline">Contato</Link>
              </li>
              <li>
                <Link to="/resultados" className="hover:underline font-bold">Resultados Online</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 font-montserrat">Contato</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <Phone size={18} className="mr-2 mt-1" />
                <div>
                  <p>(XX) XXXX-XXXX</p>
                  <p>(XX) XXXXX-XXXX</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail size={18} className="mr-2 mt-1" />
                <p>contato@diagnosticvet.com.br</p>
              </div>
              <div className="flex items-start">
                <MapPin size={18} className="mr-2 mt-1" />
                <p>Av. Principal, 1000 - Centro<br />Cidade - Estado, 00000-000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="py-4 bg-[#1e4580] text-center text-sm">
        <div className="container mx-auto">
          <p>&copy; {new Date().getFullYear()} DIAGNOSTIC - Centro de Diagnóstico Veterinário. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
