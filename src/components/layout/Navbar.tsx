import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MapPin, Menu, MessageCircle, Phone, X } from "lucide-react";

const resultUrl = "https://portal2.softeasy.com.br:444/?token=134";
const requisitionUrl = "https://unityvet.com.br/user/login";
const whatsappUrl = "https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre o DIAGNOSTIC.";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => setIsOpen(false), [location.pathname]);

  const scrollToSection = (id: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    setIsOpen(false);
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { label: "Início", path: "/" },
    { label: "Serviços", onClick: scrollToSection("servicos") },
    { label: "Exames", path: "/exames" },
    { label: "A empresa", path: "/empresa" },
    { label: "Formulários", onClick: scrollToSection("formularios") },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="h-9 bg-[#071b2b] text-white">
        <div className="site-container flex h-full items-center justify-between text-[0.72rem] font-medium tracking-wide text-white/75">
          <div className="flex items-center gap-5">
            <a href="tel:+5561996490628" className="flex items-center gap-2 transition-colors hover:text-white">
              <Phone className="h-3.5 w-3.5 text-[#f36a4b]" />
              <span>(61) 99649-0628</span>
            </a>
            <span className="hidden items-center gap-2 lg:flex">
              <MapPin className="h-3.5 w-3.5 text-[#f36a4b]" />
              Granja do Torto, Brasília - DF
            </span>
          </div>
          <div className="flex h-full items-center">
            <a href={resultUrl} target="_blank" rel="noopener noreferrer" className="flex h-full items-center gap-1.5 bg-brand-blue px-3 font-bold text-white transition-colors hover:bg-blue-500 sm:px-5">
              Resultados <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a href={requisitionUrl} target="_blank" rel="noopener noreferrer" className="flex h-full items-center gap-1.5 bg-[#ef6547] px-3 font-bold text-white transition-colors hover:bg-[#d95035] sm:px-5">
              <span className="hidden sm:inline">Requisição</span> AIE/Mormo <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      <nav className={`border-b transition-all duration-300 ${isScrolled ? "border-slate-200/80 bg-white/95 shadow-[0_12px_40px_rgba(7,27,43,0.06)] backdrop-blur-xl" : "border-slate-200/70 bg-white"}`}>
        <div className={`site-container flex items-center justify-between transition-all duration-300 ${isScrolled ? "h-[68px]" : "h-[76px]"}`}>
          <Link to="/" className="relative z-20 flex items-center" aria-label="Página inicial DIAGNOSTIC">
            <img src="/lovable-uploads/c9f19c25-abbe-4074-a54d-5594db7911b0.png" alt="DIAGNOSTIC" className={`w-auto object-contain transition-all duration-300 ${isScrolled ? "h-9" : "h-10"}`} />
          </Link>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => item.path ? (
              <Link
                key={item.label}
                to={item.path}
                className={`relative py-2 text-[0.82rem] font-bold transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:bg-[#f05d3d] after:transition-transform ${location.pathname === item.path ? "text-[#0a2132] after:scale-x-100" : "text-slate-700 after:scale-x-0 hover:text-brand-blue hover:after:scale-x-100"}`}
              >
                {item.label}
              </Link>
            ) : (
              <button key={item.label} onClick={item.onClick} className="relative py-2 text-[0.82rem] font-bold text-slate-700 transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:origin-left after:scale-x-0 after:bg-[#f05d3d] after:transition-transform hover:text-brand-blue hover:after:scale-x-100">
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden items-center lg:flex">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2.5 rounded-full bg-[#0a2132] px-5 py-2.5 text-[0.8rem] font-semibold text-white transition-all hover:bg-brand-blue">
              <MessageCircle className="h-4 w-4" />
              Fale conosco
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          <button onClick={() => setIsOpen((current) => !current)} className="relative z-20 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white text-[#0a2132] lg:hidden" aria-expanded={isOpen} aria-label={isOpen ? "Fechar menu" : "Abrir menu"}>
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.2 }} className={`fixed inset-x-0 bottom-0 z-10 overflow-y-auto bg-[#f6f8f9] lg:hidden ${isScrolled ? "top-[104px]" : "top-[112px]"}`}>
              <div className="site-container flex min-h-full flex-col py-8">
                <div className="border-t border-slate-200">
                  {navItems.map((item, index) => item.path ? (
                    <Link key={item.label} to={item.path} className="flex items-center justify-between border-b border-slate-200 py-5 text-xl font-semibold text-[#0a2132]">
                      <span className="flex items-center gap-4"><span className="text-xs font-medium text-slate-400">0{index + 1}</span>{item.label}</span>
                      <ArrowUpRight className="h-5 w-5 text-slate-400" />
                    </Link>
                  ) : (
                    <button key={item.label} onClick={item.onClick} className="flex w-full items-center justify-between border-b border-slate-200 py-5 text-left text-xl font-semibold text-[#0a2132]">
                      <span className="flex items-center gap-4"><span className="text-xs font-medium text-slate-400">0{index + 1}</span>{item.label}</span>
                      <ArrowUpRight className="h-5 w-5 text-slate-400" />
                    </button>
                  ))}
                </div>
                <div className="mt-auto pt-8">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex w-full items-center justify-center gap-2 rounded-full bg-[#0a2132] px-6 py-4 font-semibold text-white">
                    <MessageCircle className="h-5 w-5" /> Falar com a equipe
                  </a>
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
