import { Link } from "react-router-dom";
import { Facebook, Instagram, Youtube, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-brand-blue text-white">
      <div className="container mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
          <div>
            <img src="/lovable-uploads/c9f19c25-abbe-4074-a54d-5594db7911b0.png" alt="DIAGNOSTIC Logo" className="h-14 bg-white px-3 py-2 rounded mb-4" />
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
                <a 
                  href="https://diagnostic.meuresultado.com.br/login.asp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline font-bold"
                >
                  Resultados Online
                </a>
              </li>
            </ul>
          </div>

          <div className="pr-4">
            <h3 className="text-lg font-semibold mb-4 font-montserrat">Contato</h3>
            <div className="space-y-4">
              <div className="flex items-start">
                <Phone size={18} className="mr-3 mt-1 flex-shrink-0" />
                <div>
                  <p className="break-words">(61) 99649-0628</p>
                </div>
              </div>
              <div className="flex items-start">
                <Mail size={18} className="mr-3 mt-1 flex-shrink-0" />
                <p className="break-words">sac@laboratoriodiagnostic.com.br</p>
              </div>
              <div className="flex items-start">
                <MapPin size={18} className="mr-3 mt-1 flex-shrink-0" />
                <p className="break-words">Parque de Exposições Agropecuárias Granja do Torto<br />Galpão B - CEP: 70.636-100 / Brasília - DF</p>
              </div>
            </div>
          </div>

          <div className="pl-2">
            <h3 className="text-lg font-semibold mb-4 font-montserrat">Certificações e Credenciamentos</h3>
            <div className="space-y-4">
              {/* INMETRO Badge */}
              <div>
                <a 
                  href="http://www.inmetro.gov.br/laboratorios/rble/detalhe_laboratorio.asp?nom_apelido=DIAGNOSTIC"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block hover:opacity-80 transition-opacity"
                >
                  <img 
                    src="/lovable-uploads/15172263-4843-4f6d-83e6-3af126fea4e3.png" 
                    alt="INMETRO - Rede Brasileira de Laboratórios de Ensaio" 
                    className="h-14 w-auto mb-3"
                  />
                </a>
              </div>

              {/* Rede Metrológica RS */}
              <div>
                <img 
                  src="/lovable-uploads/0b719642-3419-4632-af0b-c75f29356a5f.png" 
                  alt="Rede Metrológica RS" 
                  className="h-10 w-auto mb-3"
                />
              </div>

              {/* ControlLab */}
              <div>
                <img 
                  src="/lovable-uploads/474cf77d-7056-4c0e-9c8f-2df009123f33.png" 
                  alt="ControlLab - Lado a lado com você" 
                  className="h-10 w-auto mb-3"
                />
              </div>

              {/* MAPA */}
              <div>
                <img 
                  src="/lovable-uploads/379c03aa-834d-485a-8ea6-b8dd65103a56.png" 
                  alt="MAPA - Ministério da Agricultura e Pecuária" 
                  className="h-10 w-auto"
                />
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4 font-montserrat">Premiações</h3>
            <div className="space-y-4">
              {/* Latin American Quality Institute */}
              <div>
                <img 
                  src="/lovable-uploads/adc5a850-be52-4977-96d2-e446d664845d.png" 
                  alt="Latin American Quality Institute" 
                  className="h-10 w-auto mb-3"
                />
              </div>

              {/* Prêmio Qualidade Brasil 2015 */}
              <div>
                <img 
                  src="/lovable-uploads/b24d1c14-07dd-4abf-8250-3ea0f9bfa91f.png" 
                  alt="Prêmio Qualidade Brasil 2015" 
                  className="h-14 w-auto mb-3"
                />
              </div>

              {/* Latin American Quality Awards 2016 */}
              <div>
                <img 
                  src="/lovable-uploads/d70daa97-f1e2-4d25-84c0-39aa7e110c85.png" 
                  alt="Latin American Quality Awards 2016" 
                  className="h-14 w-auto mb-3"
                />
              </div>

              {/* Águia Americana Selo de Qualidade */}
              <div>
                <img 
                  src="/lovable-uploads/9c5920fd-4f42-42d8-bc80-d3772e37cc35.png" 
                  alt="Águia Americana Selo de Qualidade" 
                  className="h-10 w-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="py-4 bg-[#1e4580] text-center text-sm">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-4">
          <p>&copy; {new Date().getFullYear()} DIAGNOSTIC - Centro de Diagnóstico Veterinário. Todos os direitos reservados.</p>
          <span className="hidden sm:inline">•</span>
          <p>
            Desenvolvido por{" "}
            <a href="https://www.vieiranunes.com/" target="_blank" rel="noopener noreferrer" className="hover:underline hover:text-gray-300 transition-colors font-medium">
              VieiraNunes
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
