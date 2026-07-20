import { motion } from "framer-motion";
import { ArrowUpRight, BadgeCheck, HeartPulse, Scale } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const principles = [
  { icon: BadgeCheck, title: "Qualidade", text: "Padronização de metodologias e melhoria contínua em todos os processos analíticos." },
  { icon: Scale, title: "Imparcialidade", text: "Proteção das informações e integridade operacional em cada resultado entregue." },
  { icon: HeartPulse, title: "Bem-estar", text: "Ciência aplicada ao cuidado, à saúde e à qualidade de vida dos animais." },
];

const Empresa = () => (
  <div className="flex min-h-screen flex-col bg-white">
    <Navbar />
    <main className="flex-grow pt-[112px]">
      <header className="relative overflow-hidden bg-[#071b2c] py-20 text-white sm:py-28">
        <div className="surface-grid absolute inset-0 opacity-25" />
        <div className="site-container relative grid gap-10 lg:grid-cols-[1fr_430px] lg:items-end">
          <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }}>
            <span className="eyebrow text-[#6fd18b] before:bg-[#6fd18b]">A empresa</span>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">Ciência veterinária feita com rigor e propósito.</h1>
          </motion.div>
          <p className="border-l border-white/15 pl-6 text-lg leading-relaxed text-slate-300">Mais de duas décadas transformando tecnologia, experiência e cuidado em diagnósticos confiáveis.</p>
        </div>
      </header>

      <section className="section-space">
        <div className="site-container grid gap-14 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <div>
            <span className="eyebrow">Nossa trajetória</span>
            <p className="mt-6 font-display text-2xl font-semibold leading-snug text-[#071b2c]">Inovação no laboratório, proximidade no atendimento.</p>
          </div>
          <motion.div className="space-y-7 text-lg leading-relaxed text-slate-600" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p>O Laboratório Diagnostic nasceu para inovar e modernizar as análises clínicas veterinárias, com compromisso permanente com as boas práticas profissionais, a qualidade dos ensaios e o bem-estar animal.</p>
            <p>Investimos na padronização de metodologias, no aperfeiçoamento dos processos e na capacitação contínua da equipe. Assim, entregamos credibilidade, imparcialidade e segurança em cada resultado.</p>
            <p>Com médicos-veterinários, biólogos e farmacêuticos especializados, realizamos mais de 100 análises distintas e orientamos nossos clientes na escolha do exame e do programa sanitário mais adequado.</p>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#f2f6f8]">
        <div className="site-container grid border-l border-slate-200 md:grid-cols-3">
          {principles.map(({ icon: Icon, title, text }, index) => (
            <motion.article key={title} className="border-b border-r border-t border-slate-200 bg-white p-8 sm:p-10" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.08 }}>
              <Icon className="h-7 w-7 text-brand-blue" strokeWidth={1.5} />
              <h2 className="mt-12 font-display text-2xl font-semibold text-slate-950">{title}</h2>
              <p className="mt-4 leading-relaxed text-slate-600">{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section-space bg-[#eaf2f7]">
        <div className="site-container grid gap-4 md:grid-cols-2">
          <div className="bg-brand-blue p-8 text-white sm:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-blue-200">Visão</span>
            <h2 className="mt-8 font-display text-3xl font-semibold leading-tight">Ser referência em qualidade, inovação, gestão e competitividade.</h2>
            <p className="mt-5 leading-relaxed text-blue-100">Ampliar nossa atuação e fortalecer relações duradouras com clientes e parceiros.</p>
          </div>
          <div className="bg-[#071b2c] p-8 text-white sm:p-12">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#6fd18b]">Missão</span>
            <h2 className="mt-8 font-display text-3xl font-semibold leading-tight">Assegurar excelência, exatidão e confiança em cada ensaio.</h2>
            <p className="mt-5 leading-relaxed text-slate-300">Serviços de qualidade, capacitação permanente e compromisso com a saúde e o bem-estar animal.</p>
          </div>
        </div>
      </section>

      <section className="bg-brand-blue py-16 text-white">
        <div className="site-container flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
          <h2 className="max-w-3xl font-display text-3xl font-semibold tracking-tight sm:text-4xl">Quer conhecer melhor nossa estrutura e nossas soluções?</h2>
          <a href="https://wa.me/5561996490628?text=Olá! Gostaria de conhecer melhor o DIAGNOSTIC." target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center gap-3 bg-white px-6 py-4 text-sm font-bold text-brand-blue transition-colors hover:bg-[#6fd18b] hover:text-[#071b2c]">Falar com a equipe <ArrowUpRight className="h-5 w-5" /></a>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Empresa;
