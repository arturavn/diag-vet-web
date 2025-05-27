
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, FileText, Loader2 } from "lucide-react";
import { motion } from "framer-motion";
import { usePDFs } from "@/hooks/usePDFs";

const DownloadSection = () => {
  const { files, loading, getPublicUrl } = usePDFs();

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

  const handleDownload = (filePath: string, fileName: string) => {
    try {
      const url = getPublicUrl(filePath);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      alert('Erro ao fazer download do arquivo. Entre em contato conosco pelo WhatsApp.');
      window.open('https://wa.me/5561996490628?text=Olá! Estou com problemas para fazer download dos formulários.', '_blank');
    }
  };

  const renderDownloadCards = (categoryFiles: Array<{ id: string; name: string; description: string | null; file_path: string; file_size: number | null }>) => {
    if (categoryFiles.length === 0) {
      return (
        <div className="text-center py-8">
          <p className="text-gray-500">Nenhum arquivo disponível nesta categoria no momento.</p>
          <p className="text-sm text-gray-400 mt-2">
            Entre em contato conosco pelo WhatsApp para solicitar os formulários.
          </p>
          <Button 
            variant="outline" 
            className="mt-4"
            onClick={() => window.open('https://wa.me/5561996490628?text=Olá! Gostaria de solicitar os formulários desta categoria.', '_blank')}
          >
            Solicitar via WhatsApp
          </Button>
        </div>
      );
    }

    return (
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {categoryFiles.map((file) => (
          <motion.div key={file.id} variants={item}>
            <Card className="bg-white border-none shadow-md hover:shadow-lg transition-all duration-300 h-full group">
              <CardContent className="pt-6">
                <div className="flex items-start mb-4">
                  <div className="mr-4 p-2 rounded-full bg-blue-50 text-brand-blue">
                    <FileText size={20} />
                  </div>
                  <div>
                    <h4 className="font-medium text-lg mb-1 group-hover:text-brand-blue transition-colors">
                      {file.name}
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      {file.description || 'Documento para download'}
                    </p>
                    {file.file_size && (
                      <p className="text-xs text-gray-400 mt-1">
                        ({(file.file_size / 1024 / 1024).toFixed(2)} MB)
                      </p>
                    )}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  variant="outline" 
                  className="w-full group-hover:bg-brand-blue group-hover:text-white group-hover:border-brand-blue transition-all duration-300" 
                  onClick={() => handleDownload(file.file_path, file.name)}
                >
                  <Download className="mr-2 h-4 w-4" />
                  <span>Download PDF</span>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    );
  };

  const categories = [
    { key: 'termos', label: 'Termos' },
    { key: 'requisicoes', label: 'Requisições' },
    { key: 'instrucoes', label: 'Instruções' },
  ];

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="flex items-center justify-center py-12"
      >
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Carregando documentos...</span>
      </motion.div>
    );
  }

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
          {categories.map(category => (
            <TabsTrigger 
              key={category.key}
              value={category.key}
              className="data-[state=active]:bg-brand-blue data-[state=active]:text-white rounded-full px-6 py-2.5"
            >
              {category.label}
            </TabsTrigger>
          ))}
        </TabsList>
        
        {categories.map(category => (
          <TabsContent key={category.key} value={category.key} className="mt-0">
            {renderDownloadCards(files.filter(file => file.category === category.key))}
          </TabsContent>
        ))}
      </Tabs>
    </motion.div>
  );
};

export default DownloadSection;
