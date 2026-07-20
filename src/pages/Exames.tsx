import { motion } from "framer-motion";
import { ArrowUpRight, Microscope, FlaskConical, TestTube, Heart, Clock, FileText } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface ExamItem {
  description: string;
  codigo: string;
  amostra: string;
  resultado: string;
}

interface ExamData {
  icon: string;
  title: string;
  description?: string;
  codigo?: string;
  amostra?: string;
  resultado?: string;
  items?: ExamItem[];
}

const Exames = () => {
  const examDetails: Record<string, ExamData> = {
    "Análise de Água": {
      icon: "🧪",
      title: "Análise da Água",
      description: "Água – Pureza, pH, Contagem Bacteriana, Coliformes, E. coli",
      codigo: "859",
      amostra: "Frasco coletor de água (200ml)",
      resultado: "20 dias úteis"
    },
    "Análise de Leite": {
      icon: "🧀",
      title: "Análise do Leite",
      items: [
        {
          description: "Brucelose (Brucella abortus) – Ring Test",
          codigo: "490",
          amostra: "Frasco com formol 1% (10ml)",
          resultado: "4 horas"
        },
        {
          description: "Composição (gordura, proteína, lactose etc.)",
          codigo: "868",
          amostra: "Frasco tampa branca com conservante (leite cru refrigerado)",
          resultado: "20 dias úteis"
        }
      ]
    },
    "Biologia Molecular": {
      icon: "🧬",
      title: "Genética / Reprodução",
      items: [
        {
          description: "BLAD – Deficiência de Adesão Leucocitária (Bovino)",
          codigo: "872",
          amostra: "Sangue (EDTA), pelos ou sêmen",
          resultado: "10 dias úteis"
        },
        {
          description: "Sexagem de Aves (PCR)",
          codigo: "540",
          amostra: "Papel filtro com sangue ou penas novas",
          resultado: "7 dias úteis"
        }
      ]
    },
    "Bioquímica – Enzimas": {
      icon: "🧫",
      title: "Bioquímica / Enzimas",
      items: [
        {
          description: "Fosfatase Alcalina",
          codigo: "101",
          amostra: "Tampa vermelha (sangue/soro)",
          resultado: "4 horas"
        },
        {
          description: "TGO/AST e TGP/ALT",
          codigo: "111 / 112",
          amostra: "Tampa vermelha",
          resultado: "4 horas"
        }
      ]
    },
    "Hematologia": {
      icon: "🩸",
      title: "Hematologia",
      items: [
        {
          description: "Hemograma completo",
          codigo: "39",
          amostra: "Tampa roxa (EDTA)",
          resultado: "6 horas"
        },
        {
          description: "Mielograma",
          codigo: "132",
          amostra: "3 lâminas (medula óssea)",
          resultado: "2 dias úteis"
        }
      ]
    },
    "Hormônios / Dosagens": {
      icon: "🧪",
      title: "Hormônios / Dosagens",
      items: [
        {
          description: "Cortisol",
          codigo: "935 / 936 (Eletroquimio / Radioimunoensaio)",
          amostra: "Tampa vermelha",
          resultado: "5 dias úteis"
        },
        {
          description: "TSH / T3 / T4",
          codigo: "71 / 66 / 917–918",
          amostra: "Tampa vermelha",
          resultado: "5 dias úteis"
        }
      ]
    },
    "Imunologia": {
      icon: "🦠",
      title: "PCRs – Doenças Infecciosas",
      items: [
        {
          description: "Cinomose – Qualitativo e Quantitativo",
          codigo: "461 / 720",
          amostra: "Tampa roxa (sangue total)",
          resultado: "10 dias úteis"
        },
        {
          description: "Babesiose / Piroplasmose",
          codigo: "531",
          amostra: "Tampa roxa (EDTA)",
          resultado: "7 dias úteis"
        }
      ]
    },
    "Micologia": {
      icon: "🍄",
      title: "Micologia",
      items: [
        {
          description: "Cultura para fungos",
          codigo: "55",
          amostra: "Swab ou lâmina (pelos/unhas)",
          resultado: "30 dias úteis"
        },
        {
          description: "Malassezia – Cerumen",
          codigo: "56",
          amostra: "Cerumen",
          resultado: "6 horas"
        }
      ]
    },
    "Parasitologia": {
      icon: "🧫",
      title: "Parasitologia",
      description: "Coproparasitológico (várias técnicas)",
      codigo: "255 / 323 / 358 / 309",
      amostra: "Fezes em frasco apropriado",
      resultado: "6 a 24 horas"
    },
    "Toxicologia": {
      icon: "🧪",
      title: "Toxicologia",
      items: [
        {
          description: "Inseticidas Organofosforados",
          codigo: "356",
          amostra: "Tubo com heparina",
          resultado: "10 dias úteis"
        },
        {
          description: "Pacote Toxicológico Completo",
          codigo: "262",
          amostra: "Conteúdo gástrico, urina ou ração",
          resultado: "10 a 15 dias úteis"
        }
      ]
    },
    "Urinálise": {
      icon: "💧",
      title: "Urinálise",
      description: "Urina Tipo 1 (químico, físico, sedimento)",
      codigo: "49",
      amostra: "Seringa ou frasco coletor",
      resultado: "4 horas"
    },
    "PERFIL": {
      icon: "📋",
      title: "Perfis Combinados (Check-ups)",
      items: [
        {
          description: "Perfil Rotina 1: Hemograma + ALT + Creatinina",
          codigo: "372",
          amostra: "Tampa roxa + Tampa vermelha",
          resultado: "4 horas"
        },
        {
          description: "Perfil Leishmaniose IV: ELISA + RIFI + Imunohistoquímica",
          codigo: "400",
          amostra: "Soro + Linfonodo/Medula",
          resultado: "15 dias úteis"
        }
      ]
    }
  };

  const exames = [
    { nome: "Análise de Água", icon: TestTube },
    { nome: "Análise de Leite", icon: FlaskConical },
    { nome: "Anatomia Patológica", icon: Microscope },
    { nome: "Bioquímica – Enzimas", icon: TestTube },
    { nome: "Bioquímica – Substratos/Eletrólitos/Outro", icon: FlaskConical },
    { nome: "Coagulograma", icon: Heart },
    { nome: "Biologia Molecular", icon: Microscope },
    { nome: "Exclusividade Diagnostic", icon: TestTube },
    { nome: "Hematologia", icon: Heart },
    { nome: "Hormônios / Dosagens", icon: FlaskConical },
    { nome: "Imunologia", icon: Microscope },
    { nome: "Micologia", icon: TestTube },
    { nome: "Microbiologia", icon: FlaskConical },
    { nome: "Parasitologia", icon: Microscope },
    { nome: "Teste alérgico", icon: Heart },
    { nome: "Toxicologia", icon: TestTube },
    { nome: "Urinálise", icon: FlaskConical },
    { nome: "Vacina Autógena", icon: Microscope },
    { nome: "Outros exames", icon: TestTube },
    { nome: "PERFIL", icon: Heart }
  ];

  const renderExamInfo = (examData: ExamData) => {
    if (examData.items) {
      return (
        <div className="space-y-6">
          {examData.items.map((item, index) => (
            <div key={index} className="border border-slate-200 bg-slate-50 p-5">
              <h4 className="mb-4 font-display font-semibold text-slate-950">{item.description}</h4>
              <div className="grid grid-cols-1 gap-4 text-sm text-slate-600 md:grid-cols-3">
                <div className="flex items-center">
                  <FileText className="w-4 h-4 text-brand-blue mr-2" />
                  <span className="font-medium">Código:</span>
                  <span className="ml-1">{item.codigo}</span>
                </div>
                <div className="flex items-center">
                  <TestTube className="w-4 h-4 text-brand-blue mr-2" />
                  <span className="font-medium">Amostra:</span>
                  <span className="ml-1">{item.amostra}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="w-4 h-4 text-brand-blue mr-2" />
                  <span className="font-medium">Resultado:</span>
                  <span className="ml-1">{item.resultado}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      );
    } else {
      return (
        <div className="border border-slate-200 bg-slate-50 p-5">
          <p className="mb-4 text-slate-700">{examData.description}</p>
          <div className="grid grid-cols-1 gap-4 text-sm text-slate-600 md:grid-cols-3">
            <div className="flex items-center">
              <FileText className="w-4 h-4 text-brand-blue mr-2" />
              <span className="font-medium">Código:</span>
              <span className="ml-1">{examData.codigo}</span>
            </div>
            <div className="flex items-center">
              <TestTube className="w-4 h-4 text-brand-blue mr-2" />
              <span className="font-medium">Amostra:</span>
              <span className="ml-1">{examData.amostra}</span>
            </div>
            <div className="flex items-center">
              <Clock className="w-4 h-4 text-brand-blue mr-2" />
              <span className="font-medium">Resultado:</span>
              <span className="ml-1">{examData.resultado}</span>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#f6f9fb]">
      <Navbar />

      <main className="flex-grow pt-[112px]">
        <header className="bg-[#071b2c] py-20 text-white sm:py-28">
          <div className="site-container grid gap-9 lg:grid-cols-[1fr_440px] lg:items-end">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="eyebrow text-[#6fd18b] before:bg-[#6fd18b]">Portfólio laboratorial</span>
            <h1 className="mt-6 max-w-4xl font-display text-5xl font-semibold leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">Exames para investigar com confiança.</h1>
          </motion.div>
          <p className="text-lg leading-relaxed text-slate-300">Mais de 100 análises para apoiar a prevenção, o diagnóstico e o acompanhamento de diferentes espécies.</p>
          </div>
        </header>

        <section className="section-space">
          <div className="site-container">
          <div className="mb-12 flex flex-col gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div><span className="eyebrow">Especialidades</span><h2 className="mt-5 font-display text-3xl font-semibold text-[#071b2c] sm:text-4xl">Encontre a análise que você procura.</h2></div>
            <p className="max-w-md text-sm leading-relaxed text-slate-500">Selecione os itens disponíveis para consultar amostra, código e prazo estimado.</p>
          </div>
          <div className="grid grid-cols-1 border-l border-t border-slate-200 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {exames.map((exame, index) => {
              const IconComponent = exame.icon;
              const hasDetails = examDetails[exame.nome as keyof typeof examDetails];
              
              return (
                <motion.div
                  key={exame.nome}
                  className="group min-h-[230px] border-b border-r border-slate-200 bg-white p-6 transition-colors duration-500 hover:bg-[#eaf2f7]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  {hasDetails ? (
                    <Dialog>
                      <DialogTrigger asChild>
                        <button type="button" className="flex h-full w-full cursor-pointer flex-col items-start text-left">
                          <div className="grid h-11 w-11 place-items-center border border-slate-200 text-brand-blue transition-all group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white">
                            <IconComponent className="h-5 w-5" strokeWidth={1.6} />
                          </div>
                          <h3 className="mt-10 font-display text-lg font-semibold leading-snug text-slate-950">
                            {exame.nome}
                          </h3>
                          <p className="mt-3 text-sm text-brand-blue">
                            Consultar detalhes →
                          </p>
                        </button>
                      </DialogTrigger>
                      <DialogContent className="max-h-[80vh] max-w-4xl overflow-y-auto rounded-none border-slate-200">
                        <DialogHeader>
                          <DialogTitle className="flex items-center font-display text-2xl font-semibold text-[#071b2c]">
                            <span className="text-3xl mr-3">{hasDetails.icon}</span>
                            {hasDetails.title}
                          </DialogTitle>
                          <DialogDescription>Informações de código, amostra e prazo estimado para esta análise.</DialogDescription>
                        </DialogHeader>
                        <div className="mt-6">
                          {renderExamInfo(hasDetails)}
                        </div>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <div className="flex h-full flex-col items-start text-left">
                      <div className="grid h-11 w-11 place-items-center border border-slate-200 text-brand-blue transition-all group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white">
                        <IconComponent className="h-5 w-5" strokeWidth={1.6} />
                      </div>
                      <h3 className="mt-10 font-display text-lg font-semibold leading-snug text-slate-950">
                        {exame.nome}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-slate-500">
                        Análise especializada com equipamentos de última geração
                      </p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="mt-14 grid gap-8 bg-brand-blue p-8 text-white sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <div><h2 className="font-display text-3xl font-semibold">Precisa de mais informações?</h2><p className="mt-3 text-lg text-blue-100">Nossa equipe está pronta para orientar você na escolha do exame correto.</p></div>
            <a 
              href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre os exames do DIAGNOSTIC."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-between gap-5 bg-white px-7 py-4 text-sm font-bold text-brand-blue transition-colors hover:bg-[#6fd18b] hover:text-[#071b2c]"
            >
              Falar com a equipe <ArrowUpRight className="h-5 w-5" />
            </a>
          </motion.div>
        </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Exames;
