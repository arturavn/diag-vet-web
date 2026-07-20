import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, Truck, UserPlus, Users } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const servicos = [
  { titulo: "Cadastro de clínicas", descricao: "Um processo direto para cadastrar sua clínica, organizar o atendimento e ter acesso aos serviços do laboratório.", icon: UserPlus },
  { titulo: "Cadastro de clientes", descricao: "Informações organizadas e acessíveis para simplificar o fluxo entre clínica, tutor e laboratório.", icon: Users },
  { titulo: "Coleta de material", descricao: "Equipe treinada e protocolos definidos para preservar a integridade das amostras em todo o percurso.", icon: Truck },
  { titulo: "Assessoria científica", descricao: "Suporte técnico de médicos-veterinários para orientar a investigação diagnóstica e a interpretação dos resultados.", icon: BookOpen },
];

const Servicos = () => (
  <div className="flex min-h-screen flex-col bg-[#f7f9fa]">
    <Navbar />
    <main className="flex-grow pt-[112px]">
      <header className="bg-white py-20 sm:py-28">
        <div className="site-container grid gap-8 lg:grid-cols-[1fr_440px] lg:items-end">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}>
            <span className="eyebrow">Nossos serviços</span>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.045em] text-[#071b2c] sm:text-6xl lg:text-7xl">Suporte especializado em cada etapa.</h1>
          </motion.div>
          <p className="text-lg leading-relaxed text-slate-600">Uma operação integrada para facilitar a rotina dos parceiros, proteger as amostras e apoiar decisões clínicas mais seguras.</p>
        </div>
      </header>

      <section className="pb-24 sm:pb-32">
        <div className="site-container grid border-l border-t border-slate-200 lg:grid-cols-2">
          {servicos.map(({ titulo, descricao, icon: Icon }, index) => (
            <motion.article key={titulo} className="group relative min-h-[360px] border-b border-r border-slate-200 bg-white p-8 transition-colors duration-500 hover:bg-[#eaf2f7] sm:p-11" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.08 }}>
              <span className="absolute right-8 top-8 font-display text-xs font-bold tracking-[0.16em] text-slate-400">0{index + 1}</span>
              <div className="grid h-14 w-14 place-items-center bg-brand-blue text-white"><Icon className="h-7 w-7" strokeWidth={1.6} /></div>
              <h2 className="mt-16 max-w-md font-display text-3xl font-semibold leading-tight text-[#071b2c]">{titulo}</h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">{descricao}</p>
              <a href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre os serviços do DIAGNOSTIC." target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-2 border-b border-slate-300 pb-1 text-sm font-bold text-slate-950 transition-colors hover:border-brand-blue hover:text-brand-blue">Solicitar informações <ArrowUpRight className="h-4 w-4" /></a>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="bg-[#071b2c] py-20 text-white">
        <div className="site-container grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div><span className="eyebrow text-[#6fd18b] before:bg-[#6fd18b]">Atendimento</span><h2 className="mt-5 max-w-3xl font-display text-4xl font-semibold tracking-tight">Precisa organizar uma coleta ou entender qual serviço atende sua rotina?</h2></div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col"><a href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre os serviços do DIAGNOSTIC." target="_blank" rel="noopener noreferrer" className="inline-flex min-w-56 items-center justify-between bg-[#6fd18b] px-6 py-4 text-sm font-bold text-[#071b2c]">Falar pelo WhatsApp <ArrowUpRight className="h-5 w-5" /></a><a href="tel:+5561996490628" className="inline-flex min-w-56 items-center justify-between border border-white/25 px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-white hover:text-[#071b2c]">(61) 99649-0628 <ArrowUpRight className="h-5 w-5" /></a></div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Servicos;
