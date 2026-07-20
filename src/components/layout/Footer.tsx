import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";

const partners = [
  { src: "/lovable-uploads/15172263-4843-4f6d-83e6-3af126fea4e3.png", alt: "INMETRO - Rede Brasileira de Laboratórios de Ensaio", href: "http://www.inmetro.gov.br/laboratorios/rble/detalhe_laboratorio.asp?nom_apelido=DIAGNOSTIC" },
  { src: "/lovable-uploads/0b719642-3419-4632-af0b-c75f29356a5f.png", alt: "Rede Metrológica RS" },
  { src: "/lovable-uploads/379c03aa-834d-485a-8ea6-b8dd65103a56.png", alt: "MAPA - Ministério da Agricultura e Pecuária" },
  { src: "/lovable-uploads/adc5a850-be52-4977-96d2-e446d664845d.png", alt: "Latin American Quality Institute" },
  { src: "/lovable-uploads/b24d1c14-07dd-4abf-8250-3ea0f9bfa91f.png", alt: "Prêmio Qualidade Brasil 2015" },
  { src: "/lovable-uploads/d70daa97-f1e2-4d25-84c0-39aa7e110c85.png", alt: "Latin American Quality Awards 2016" },
  { src: "/lovable-uploads/9c5920fd-4f42-42d8-bc80-d3772e37cc35.png", alt: "Águia Americana Selo de Qualidade" },
];

const Footer = () => (
  <footer className="bg-[#041420] text-white">
    <div className="site-container">
      <div className="grid gap-12 border-b border-white/10 py-16 lg:grid-cols-[1.35fr_0.65fr_1fr] lg:gap-20">
        <div>
          <img src="/lovable-uploads/c9f19c25-abbe-4074-a54d-5594db7911b0.png" alt="DIAGNOSTIC" className="h-14 w-auto bg-white px-3 py-2" />
          <p className="mt-7 max-w-md text-base leading-relaxed text-slate-400">Há mais de 25 anos, transformamos conhecimento técnico e tecnologia em diagnósticos veterinários confiáveis.</p>
          <a href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre o DIAGNOSTIC." target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 border-b border-white/25 pb-1 text-sm font-bold transition-colors hover:border-[#6fd18b] hover:text-[#6fd18b]">
            Fale com nossa equipe <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>

        <nav aria-label="Links do rodapé">
          <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#6fd18b]">Navegação</p>
          <div className="mt-6 flex flex-col gap-4 text-sm text-slate-300">
            <Link to="/empresa" className="transition-colors hover:text-white">A empresa</Link>
            <Link to="/servicos" className="transition-colors hover:text-white">Serviços</Link>
            <Link to="/exames" className="transition-colors hover:text-white">Exames</Link>
            <a href="/#formularios" className="transition-colors hover:text-white">Formulários</a>
            <a href="https://unityvet.com.br/user/login" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-white">Requisição AIE e Mormo</a>
          </div>
        </nav>

        <div>
          <p className="font-display text-xs font-bold uppercase tracking-[0.16em] text-[#6fd18b]">Contato</p>
          <div className="mt-6 space-y-5 text-sm leading-relaxed text-slate-300">
            <a href="tel:+5561996490628" className="flex items-start gap-3 transition-colors hover:text-white"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#6fd18b]" />(61) 99649-0628</a>
            <a href="mailto:sac@laboratoriodiagnostic.com.br" className="flex items-start gap-3 break-all transition-colors hover:text-white"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#6fd18b]" />sac@laboratoriodiagnostic.com.br</a>
            <p className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6fd18b]" /><span>Parque de Exposições Agropecuárias Granja do Torto<br />Galpão B · Brasília — DF · 70.636-100</span></p>
          </div>
        </div>
      </div>

      <div className="border-b border-white/10 py-9">
        <p className="mb-6 font-display text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Certificações, credenciamentos e reconhecimentos</p>
        <div className="grid grid-cols-2 gap-px overflow-hidden bg-white/10 sm:grid-cols-4 lg:grid-cols-7">
          {partners.map((partner) => {
            const logo = <img src={partner.src} alt={partner.alt} className="max-h-11 max-w-[110px] object-contain" loading="lazy" />;
            return partner.href ? (
              <a key={partner.alt} href={partner.href} target="_blank" rel="noopener noreferrer" className="grid min-h-24 place-items-center bg-white p-4 transition-colors hover:bg-slate-100">{logo}</a>
            ) : (
              <div key={partner.alt} className="grid min-h-24 place-items-center bg-white p-4">{logo}</div>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-2 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} DIAGNOSTIC. Todos os direitos reservados.</p>
        <p>Desenvolvido por <a href="https://aegiscore.com.br/" target="_blank" rel="noopener noreferrer" className="text-slate-300 transition-colors hover:text-white">AegisCore</a></p>
      </div>
    </div>
  </footer>
);

export default Footer;
