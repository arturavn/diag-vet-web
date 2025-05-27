
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, File, Trash2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface PDFFile {
  id: string;
  name: string;
  category: 'termos' | 'requisicoes' | 'instrucoes';
  description: string;
  url: string;
}

const PDFManager = () => {
  const [files, setFiles] = useState<PDFFile[]>([]);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>, category: string) => {
    const file = event.target.files?.[0];
    if (!file || file.type !== 'application/pdf') {
      toast({
        title: "Erro",
        description: "Por favor, selecione apenas arquivos PDF.",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    
    try {
      // Simular upload - em um ambiente real, você faria upload para um servidor
      const fileUrl = URL.createObjectURL(file);
      const newFile: PDFFile = {
        id: Date.now().toString(),
        name: file.name,
        category: category as PDFFile['category'],
        description: `Descrição para ${file.name}`,
        url: fileUrl,
      };

      setFiles(prev => [...prev, newFile]);
      
      toast({
        title: "Sucesso",
        description: "PDF enviado com sucesso!",
      });
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao enviar o arquivo.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteFile = (id: string) => {
    setFiles(prev => prev.filter(file => file.id !== id));
    toast({
      title: "Sucesso",
      description: "Arquivo removido com sucesso!",
    });
  };

  const categories = [
    { key: 'termos', label: 'Termos' },
    { key: 'requisicoes', label: 'Requisições' },
    { key: 'instrucoes', label: 'Instruções' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Gerenciar PDFs</h2>
        <p className="text-lg text-gray-600">
          Faça upload dos PDFs para disponibilizar download no site
        </p>
      </div>

      {categories.map(category => (
        <Card key={category.key} className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center">
              <File className="mr-2 h-5 w-5" />
              {category.label}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="mb-4">
              <Label htmlFor={`upload-${category.key}`}>Adicionar novo PDF</Label>
              <div className="flex items-center gap-4 mt-2">
                <Input
                  id={`upload-${category.key}`}
                  type="file"
                  accept=".pdf"
                  onChange={(e) => handleFileUpload(e, category.key)}
                  disabled={uploading}
                  className="flex-1"
                />
                <Button
                  variant="outline"
                  disabled={uploading}
                  className="flex items-center"
                >
                  <Upload className="mr-2 h-4 w-4" />
                  {uploading ? 'Enviando...' : 'Upload'}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {files
                .filter(file => file.category === category.key)
                .map(file => (
                  <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center">
                      <File className="mr-2 h-4 w-4 text-blue-600" />
                      <span className="font-medium">{file.name}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDeleteFile(file.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default PDFManager;
