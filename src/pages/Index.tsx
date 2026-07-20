import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Award, Microscope, UsersRound } from "lucide-react";
import { motion } from "framer-motion";
import HeroSection from "@/components/home/HeroSection";
import ServicesCards from "@/components/home/ServicesCards";
import AlertSection from "@/components/home/AlertSection";
import DownloadSection from "@/components/home/DownloadSection";
import NewsSection from "@/components/home/NewsSection";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ResultsAccessSection from "@/components/home/ResultsAccessSection";
import ExpertiseGallery from "@/components/home/ExpertiseGallery";

const companyHighlights = [
  { icon: Award, value: "25+", label: "anos dedicados à medicina veterinária" },
  { icon: Microscope, value: "100+", label: "exames em um portfólio completo" },
  { icon: UsersRound, value: "Equipe", label: "multidisciplinar e altamente qualificada" },
];

const Index = () => (
  <div className="flex min-h-screen flex-col bg-white">
    <Navbar />

    <main className="flex-grow pt-[112px]">
      <HeroSection />
      <AlertSection />

      <section id="servicos" className="section-space scroll-mt-24 bg-[#f5f8fa]">
        <div className="site-container">
          <div className="mb-14 grid gap-8 lg:grid-cols-[1fr_440px] lg:items-end">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <span className="eyebrow">Nossa expertise</span>
              <h2 className="display-title mt-5 max-w-3xl">Diagnóstico que acompanha toda a jornada do cuidado.</h2>
            </motion.div>
            <div>
              <p className="text-lg leading-relaxed text-slate-600">Soluções laboratoriais e suporte especializado para animais de companhia, equinos e produção animal.</p>
              <Link to="/servicos" className="mt-6 inline-flex items-center gap-2 border-b border-slate-300 pb-1 text-sm font-bold text-slate-950 transition-colors hover:border-brand-blue hover:text-brand-blue">
                Conhecer todos os serviços <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <ServicesCards />
        </div>
      </section>

      <ResultsAccessSection />
      <ExpertiseGallery />

      <section id="sobre" className="section-space scroll-mt-24 overflow-hidden bg-[#eaf2f7]">
        <div className="site-container grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-24">
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.25 }}>
            <span className="eyebrow">Quem somos</span>
            <h2 className="display-title mt-5 max-w-3xl">Precisão técnica com proximidade em cada atendimento.</h2>
            <div className="mt-8 max-w-2xl space-y-5 text-lg leading-relaxed text-slate-600">
              <p>A DIAGNOSTIC é referência em diagnóstico veterinário, com um portfólio completo de análises laboratoriais e apoio para diferentes espécies.</p>
              <p>Médicos-veterinários, biólogos e farmacêuticos trabalham de forma integrada para entregar resultados confiáveis e suporte técnico para decisões mais seguras.</p>
            </div>
            <Link to="/empresa" className="mt-9 inline-flex items-center gap-3 bg-brand-blue px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-[#071b2c]">
              Conheça a DIAGNOSTIC <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          <motion.div
            className="divide-y divide-slate-300/80 border-y border-slate-300/80"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
          >
            {companyHighlights.map(({ icon: Icon, value, label }) => (
              <div key={value} className="grid grid-cols-[52px_100px_1fr] items-center gap-4 py-7 sm:grid-cols-[60px_130px_1fr] sm:py-9">
                <Icon className="h-7 w-7 text-brand-blue" strokeWidth={1.5} />
                <strong className="font-display text-2xl text-[#071b2c] sm:text-3xl">{value}</strong>
                <span className="text-sm leading-relaxed text-slate-600 sm:text-base">{label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="formularios" className="section-space scroll-mt-24 bg-[#f7f9fa]">
        <div className="site-container"><DownloadSection /></div>
      </section>

      <section className="section-space bg-white">
        <div className="site-container"><NewsSection /></div>
      </section>

      <section className="relative overflow-hidden bg-brand-blue py-20 text-white sm:py-24">
        <div className="surface-grid absolute inset-0 opacity-20" />
        <div className="site-container relative grid gap-9 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <span className="eyebrow text-blue-200 before:bg-blue-200">Atendimento especializado</span>
            <h2 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">Como podemos apoiar sua rotina veterinária?</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <a href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre o DIAGNOSTIC." target="_blank" rel="noopener noreferrer" className="inline-flex min-w-56 items-center justify-between gap-4 bg-white px-6 py-4 text-sm font-bold text-brand-blue transition-colors hover:bg-[#6fd18b] hover:text-[#071b2c]">Falar com a equipe <ArrowUpRight className="h-5 w-5" /></a>
            <a href="https://portal2.softeasy.com.br:444/?token=134" target="_blank" rel="noopener noreferrer" className="inline-flex min-w-56 items-center justify-between gap-4 border border-white/30 px-6 py-4 text-sm font-bold text-white transition-colors hover:border-white hover:bg-white hover:text-brand-blue">Acessar resultados <ArrowUpRight className="h-5 w-5" /></a>
          </div>
        </div>
      </section>
    </main>

    <Footer />
  </div>
);

export default Index;
