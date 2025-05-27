
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

type PDFCategory = 'termos' | 'requisicoes' | 'instrucoes';

interface PDFFile {
  id: string;
  name: string;
  category: PDFCategory;
  description: string | null;
  file_path: string;
  file_size: number | null;
  created_at: string;
}

export const usePDFs = () => {
  const [files, setFiles] = useState<PDFFile[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const { toast } = useToast();

  const fetchPDFs = async () => {
    try {
      const { data, error } = await supabase
        .from('pdf_files')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setFiles(data || []);
    } catch (error) {
      console.error('Erro ao buscar PDFs:', error);
      toast({
        title: "Erro",
        description: "Erro ao carregar PDFs",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const uploadPDF = async (file: File, category: PDFCategory) => {
    setUploading(true);
    try {
      // Upload do arquivo para o Supabase Storage
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `${category}/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('pdfs')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Salvar metadados no banco
      const { data, error: dbError } = await supabase
        .from('pdf_files')
        .insert([{
          name: file.name,
          category,
          description: `Arquivo ${file.name}`,
          file_path: filePath,
          file_size: file.size
        }])
        .select()
        .single();

      if (dbError) throw dbError;

      setFiles(prev => [data, ...prev]);
      toast({
        title: "Sucesso",
        description: "PDF enviado com sucesso!"
      });

      return data;
    } catch (error) {
      console.error('Erro ao fazer upload:', error);
      toast({
        title: "Erro",
        description: "Erro ao enviar o arquivo.",
        variant: "destructive"
      });
      throw error;
    } finally {
      setUploading(false);
    }
  };

  const deletePDF = async (id: string, filePath: string) => {
    try {
      // Deletar arquivo do Storage
      const { error: storageError } = await supabase.storage
        .from('pdfs')
        .remove([filePath]);

      if (storageError) throw storageError;

      // Deletar registro do banco
      const { error: dbError } = await supabase
        .from('pdf_files')
        .delete()
        .eq('id', id);

      if (dbError) throw dbError;

      setFiles(prev => prev.filter(file => file.id !== id));
      toast({
        title: "Sucesso",
        description: "Arquivo removido com sucesso!"
      });
    } catch (error) {
      console.error('Erro ao deletar arquivo:', error);
      toast({
        title: "Erro",
        description: "Erro ao remover arquivo",
        variant: "destructive"
      });
      throw error;
    }
  };

  const getPublicUrl = (filePath: string) => {
    const { data } = supabase.storage
      .from('pdfs')
      .getPublicUrl(filePath);
    return data.publicUrl;
  };

  useEffect(() => {
    fetchPDFs();
  }, []);

  return {
    files,
    loading,
    uploading,
    uploadPDF,
    deletePDF,
    getPublicUrl,
    refetch: fetchPDFs
  };
};
