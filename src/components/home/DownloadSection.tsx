
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, FileText } from "lucide-react";
import { motion } from "framer-motion";

const DownloadSection = () => {
  const downloadFiles = {
    termos: [
      {
        title: "Termo de Requisição - Pessoa Física",
        description: "Formulário para requisição de exames por pessoa física",
        url: "#"
      },
      {
        title: "Termo de Requisição - Pessoa Jurídica",
        description: "Formulário para requisição de exames por clínicas e hospitais",
        url: "#"
      }
    ],
    requisicoes: [
      {
        title: "Requisição PET",
        description: "Formulário específico para exames em animais de companhia",
        url: "#"
      },
      {
        title: "Requisição Produção",
        description: "Formulário para animais de produção",
        url: "#"
      },
      {
        title: "Requisição Brucelose",
        description: "Formulário específico para exame de brucelose",
        url: "#"
      },
      {
        title: "Requisição Reteste",
        description: "Formulário para solicitação de reteste de exames",
        url: "#"
      }
    ],
    instrucoes: [
      {
        title: "Coleta de material",
        description: "Instruções para coleta adequada de amostras",
        url: "#"
      },
      {
        title: "Acondicionamento",
        description: "Orientações para acondicionamento e conservação de amostras",
        url: "#"
      },
      {
        title: "Envio de amostras",
        description: "Instruções para envio de amostras por transportadora ou correios",
        url: "#"
      }
    ]
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };
  
  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  const renderDownloadCards = (files: Array<{ title: string; description: string; url: string }>) => {
    return (
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {files.map((file, index) => (
          <motion.div key={index} variants={item}>
            <Card className="bg-white border-none shadow-md hover:shadow-lg transition-all duration-300 h-full group">
              <CardContent className="pt-6">
                <div className="flex items-start mb-4">
                  <div className="mr-4 p-2 rounded-full bg-blue-50 text-brand-blue">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-lg mb-1 group-hover:text-brand-blue transition-colors">{file.title}</h4>
                    <p className="text-muted-foreground text-sm">{file.description}</p>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-brand-blue group-hover:text-white group-hover:border-brand-blue transition-all duration-300" 
                  asChild
                >
                  <a href={file.url} download className="flex items-center justify-center">
                    <Download className="mr-2 h-4 w-4" />
                    <span>Download PDF</span>
                  </a>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="text-center mb-12">
        <span className="inline-block mb-3 px-4 py-1.5 bg-blue-100 text-brand-blue rounded-full text-sm font-medium">
          Documentação
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-montserrat">Formulários e Requisições</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Faça o download dos formulários necessários para solicitar exames e enviar amostras ao nosso laboratório.
        </p>
      </div>
      
      <Tabs defaultValue="termos" className="w-full">
        <TabsList className="mb-8 flex justify-center bg-transparent border border-gray-100 rounded-full p-1 shadow-sm mx-auto w-auto">
          <TabsTrigger 
            value="termos"
            className="data-[state=active]:bg-brand-blue data-[state=active]:text-white rounded-full px-6 py-2.5"
          >
            Termos
          </TabsTrigger>
          <TabsTrigger 
            value="requisicoes"
            className="data-[state=active]:bg-brand-blue data-[state=active]:text-white rounded-full px-6 py-2.5"
          >
            Requisições
          </TabsTrigger>
          <TabsTrigger 
            value="instrucoes"
            className="data-[state=active]:bg-brand-blue data-[state=active]:text-white rounded-full px-6 py-2.5"
          >
            Instruções
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="termos" className="mt-0">
          {renderDownloadCards(downloadFiles.termos)}
        </TabsContent>
        
        <TabsContent value="requisicoes" className="mt-0">
          {renderDownloadCards(downloadFiles.requisicoes)}
        </TabsContent>
        
        <TabsContent value="instrucoes" className="mt-0">
          {renderDownloadCards(downloadFiles.instrucoes)}
        </TabsContent>
      </Tabs>
    </motion.div>
  );
};

export default DownloadSection;
