
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, File, Trash2, Loader2, Download } from 'lucide-react';
import { usePDFs } from '@/hooks/usePDFs';

const PDFManager = () => {
  const { files, loading, uploading, uploadPDF, deletePDF, getPublicUrl } = usePDFs();

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>, category: string) => {
    const file = event.target.files?.[0];
    if (!file || file.type !== 'application/pdf') {
      return;
    }

    try {
      await uploadPDF(file, category as any);
      // Reset the input
      event.target.value = '';
    } catch (error) {
      // Error handling is done in the hook
    }
  };

  const handleDeleteFile = (id: string, filePath: string) => {
    if (window.confirm('Tem certeza que deseja excluir este arquivo?')) {
      deletePDF(id, filePath);
    }
  };

  const handleDownload = (filePath: string, fileName: string) => {
    const url = getPublicUrl(filePath);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const categories = [
    { key: 'termos', label: 'Termos' },
    { key: 'requisicoes', label: 'Requisições' },
    { key: 'instrucoes', label: 'Instruções' },
  ];

  if (loading) {
    return (
      <div className="p-6 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
        <span className="ml-2">Carregando PDFs...</span>
      </div>
    );
  }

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
                  {uploading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Enviando...
                    </>
                  ) : (
                    <>
                      <Upload className="mr-2 h-4 w-4" />
                      Upload
                    </>
                  )}
                </Button>
              </div>
            </div>

            <div className="space-y-2">
              {files
                .filter(file => file.category === category.key)
                .map(file => (
                  <div key={file.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <div className="flex items-center flex-1">
                      <File className="mr-2 h-4 w-4 text-blue-600" />
                      <div className="flex-1">
                        <span className="font-medium">{file.name}</span>
                        {file.file_size && (
                          <span className="text-sm text-gray-500 ml-2">
                            ({(file.file_size / 1024 / 1024).toFixed(2)} MB)
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDownload(file.file_path, file.name)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteFile(file.id, file.file_path)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              {files.filter(file => file.category === category.key).length === 0 && (
                <p className="text-gray-500 text-sm">Nenhum arquivo nesta categoria</p>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default PDFManager;
