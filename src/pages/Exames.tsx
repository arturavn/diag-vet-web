import { motion } from "framer-motion";
import { Microscope, FlaskConical, TestTube, Heart, X, Clock, FileText } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";

const Exames = () => {
  const [selectedExame, setSelectedExame] = useState<string | null>(null);

  const examDetails = {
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

  const renderExamInfo = (examData: any) => {
    if (examData.items) {
      return (
        <div className="space-y-6">
          {examData.items.map((item: any, index: number) => (
            <div key={index} className="bg-gray-50 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-900 mb-3">{item.description}</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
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
        <div className="bg-gray-50 p-4 rounded-lg">
          <p className="text-gray-700 mb-4">{examData.description}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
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
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-32">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-montserrat">Exames</h1>
            <div className="w-24 h-1 bg-brand-blue mx-auto mb-6"></div>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Oferecemos uma ampla gama de exames laboratoriais com mais de 100 análises distintas para atender todas as necessidades veterinárias.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {exames.map((exame, index) => {
              const IconComponent = exame.icon;
              const hasDetails = examDetails[exame.nome as keyof typeof examDetails];
              
              return (
                <motion.div
                  key={exame.nome}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100 group hover:-translate-y-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                >
                  {hasDetails ? (
                    <Dialog>
                      <DialogTrigger asChild>
                        <div className="flex flex-col items-center text-center cursor-pointer">
                          <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-blue/20 transition-colors">
                            <IconComponent className="w-8 h-8 text-brand-blue" />
                          </div>
                          <h3 className="text-lg font-semibold text-gray-900 mb-2 font-montserrat">
                            {exame.nome}
                          </h3>
                          <p className="text-sm text-gray-600">
                            Clique para ver detalhes do exame
                          </p>
                        </div>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="text-2xl font-bold text-brand-blue flex items-center">
                            <span className="text-3xl mr-3">{hasDetails.icon}</span>
                            {hasDetails.title}
                          </DialogTitle>
                        </DialogHeader>
                        <div className="mt-6">
                          {renderExamInfo(hasDetails)}
                        </div>
                      </DialogContent>
                    </Dialog>
                  ) : (
                    <div className="flex flex-col items-center text-center">
                      <div className="w-16 h-16 bg-brand-blue/10 rounded-full flex items-center justify-center mb-4 group-hover:bg-brand-blue/20 transition-colors">
                        <IconComponent className="w-8 h-8 text-brand-blue" />
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2 font-montserrat">
                        {exame.nome}
                      </h3>
                      <p className="text-sm text-gray-600">
                        Análise especializada com equipamentos de última geração
                      </p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <motion.div
            className="bg-gradient-to-r from-brand-blue to-blue-700 text-white p-8 rounded-2xl text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h2 className="text-2xl font-bold mb-4 font-montserrat">Precisa de mais informações?</h2>
            <p className="text-lg mb-6 opacity-90">
              Nossa equipe está pronta para orientá-lo na escolha do exame correto
            </p>
            <a 
              href="https://wa.me/5561996490628?text=Olá! Gostaria de mais informações sobre os exames do DIAGNOSTIC."
              className="inline-block bg-gray-500 hover:bg-gray-600 text-white px-8 py-3 rounded-full font-semibold transition-colors"
            >
              Fale Conosco
            </a>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Exames;
