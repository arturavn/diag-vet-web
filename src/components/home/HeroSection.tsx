import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, FlaskConical, ShieldCheck } from "lucide-react";

const slides = [
  {
    imageUrl: "/images/site/hero-laboratorio-pet.png",
    eyebrow: "Diagnóstico veterinário",
    title: "Ciência precisa. Cuidado que se percebe.",
    description: "Análises veterinárias conduzidas por uma equipe especializada, com tecnologia, rastreabilidade e atenção a cada paciente.",
    buttonText: "Conhecer os serviços",
    buttonLink: "/servicos",
    imagePosition: "center",
  },
  {
    imageUrl: "/images/site/hero-equinos.png",
    eyebrow: "Saúde equina",
    title: "Experiência técnica dentro e fora do laboratório.",
    description: "Suporte especializado para exames de equinos, incluindo requisições digitais de AIE e Mormo prontas para preencher.",
    buttonText: "Abrir formulário AIE",
    buttonLink: "/formularios/aie-idga",
    imagePosition: "center",
  },
  {
    imageUrl: "/images/site/hero-producao.png",
    eyebrow: "Animais de produção",
    title: "Decisões melhores começam por um diagnóstico confiável.",
    description: "Apoio laboratorial para o campo, com logística especializada e um portfólio completo para animais de produção.",
    buttonText: "Requisição de produção",
    buttonLink: "/formularios/requisicao-producao",
    imagePosition: "center",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => setCurrentSlide((current) => (current + 1) % slides.length), 7000);
    return () => window.clearInterval(interval);
  }, []);

  const slide = slides[currentSlide];

  return (
    <section className="relative isolate min-h-[900px] overflow-hidden bg-[#071b2b] text-white sm:min-h-[800px] lg:min-h-[calc(100svh-104px)]">
      <AnimatePresence mode="sync">
        <motion.div key={slide.imageUrl} initial={{ opacity: 0, scale: 1.035 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.85, ease: "easeOut" }} className="absolute inset-0 lg:left-[44%]">
          <img src={slide.imageUrl} alt="" className="h-full w-full object-cover" style={{ objectPosition: slide.imagePosition }} />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-[linear-gradient(90deg,#071b2b_0%,#071b2b_42%,rgba(7,27,43,0.78)_62%,rgba(7,27,43,0.14)_100%)] lg:block" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,27,43,0.48)_0%,#071b2b_82%)] lg:hidden" />
      <div className="surface-grid absolute inset-0 opacity-[0.14] [mask-image:linear-gradient(to_right,black,transparent_62%)]" />
      <div className="absolute -left-32 top-32 h-96 w-96 rounded-full bg-brand-blue/20 blur-[120px]" />

      <div className="site-container relative flex min-h-[900px] flex-col justify-center pb-[290px] pt-16 sm:min-h-[800px] sm:pb-44 sm:pt-20 lg:min-h-[calc(100svh-104px)] lg:pb-44 lg:pt-24">
        <div className="max-w-[760px]">
          <AnimatePresence mode="wait">
            <motion.div key={currentSlide} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.5, ease: "easeOut" }}>
              <span className="mb-7 inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-white/65">
                <span className="h-px w-8 bg-[#f36a4b]" />
                {slide.eyebrow}
              </span>
              <h1 className="text-balance font-display text-[2.8rem] font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-[4.6rem]">
                {slide.title}
              </h1>
              <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                {slide.description}
              </p>
              <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                <Link to={slide.buttonLink} className="group inline-flex items-center gap-3 rounded-full bg-[#f05d3d] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-[#db4d31]">
                  {slide.buttonText}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <a href="#formularios" className="inline-flex items-center gap-2 px-2 py-3 text-sm font-semibold text-white/75 transition-colors hover:text-white">
                  <FlaskConical className="h-4 w-4 text-[#76b8d6]" />
                  Formulários digitais
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute bottom-8 left-5 right-5 border-t border-white/15 pt-6 sm:left-8 sm:right-8 lg:left-10 lg:right-10">
          <div className="grid gap-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <div className="grid max-w-2xl grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-3">
              <div><strong className="block font-display text-2xl font-semibold">25+</strong><span className="mt-1 block text-[0.68rem] uppercase tracking-[0.12em] text-white/50">anos de experiência</span></div>
              <div className="border-l border-white/15 pl-5"><strong className="block font-display text-2xl font-semibold">100+</strong><span className="mt-1 block text-[0.68rem] uppercase tracking-[0.12em] text-white/50">análises disponíveis</span></div>
              <div className="col-span-2 border-t border-white/15 pt-5 sm:col-span-1 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0"><strong className="flex items-center gap-2 font-display text-2xl font-semibold"><ShieldCheck className="h-5 w-5 text-[#76b8d6]" /> Qualidade</strong><span className="mt-1 block text-[0.68rem] uppercase tracking-[0.12em] text-white/50">controle em cada etapa</span></div>
            </div>
            <div className="flex items-center gap-2">
              {slides.map((item, index) => (
                <button key={item.title} onClick={() => setCurrentSlide(index)} className={`h-1 rounded-full transition-all duration-300 ${currentSlide === index ? "w-12 bg-[#f05d3d]" : "w-6 bg-white/25 hover:bg-white/50"}`} aria-label={`Exibir destaque ${index + 1}`} />
              ))}
              <span className="ml-3 text-xs tabular-nums text-white/50">0{currentSlide + 1} / 0{slides.length}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
