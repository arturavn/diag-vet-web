
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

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

  const renderDownloadCards = (files: Array<{ title: string; description: string; url: string }>) => {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {files.map((file, index) => (
          <Card key={index} className="card-hover">
            <CardContent className="pt-6">
              <h4 className="font-medium text-lg mb-2">{file.title}</h4>
              <p className="text-muted-foreground text-sm">{file.description}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full" asChild>
                <a href={file.url} download>Download PDF</a>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    );
  };

  return (
    <div>
      <h2 className="section-title">Formulários e Requisições</h2>
      
      <Tabs defaultValue="termos" className="w-full">
        <TabsList className="mb-6">
          <TabsTrigger value="termos">Termos</TabsTrigger>
          <TabsTrigger value="requisicoes">Requisições</TabsTrigger>
          <TabsTrigger value="instrucoes">Instruções</TabsTrigger>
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
    </div>
  );
};

export default DownloadSection;
