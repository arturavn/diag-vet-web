
import { useState, useEffect } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

interface Comunicado {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string | null;
}

export const useComunicados = () => {
  const [comunicados, setComunicados] = useState<Comunicado[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const fetchComunicados = async () => {
    try {
      console.log('Iniciando busca de comunicados...');
      setLoading(true);
      
      const { data, error } = await supabase
        .from('comunicados')
        .select('id, title, date, summary, image')
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Erro do Supabase:', error);
        throw error;
      }
      
      console.log('Comunicados encontrados:', data);
      console.log('Quantidade de comunicados:', data?.length || 0);
      
      // Garantir que sempre temos um array, mesmo se data for null
      const comunicadosData = data || [];
      setComunicados(comunicadosData);
      
    } catch (error) {
      console.error('Erro ao buscar comunicados:', error);
      toast({
        title: "Erro",
        description: "Erro ao carregar comunicados. Tente novamente.",
        variant: "destructive"
      });
      // Em caso de erro, garantir que temos um array vazio
      setComunicados([]);
    } finally {
      setLoading(false);
    }
  };

  const addComunicado = async (comunicado: Omit<Comunicado, 'id'>) => {
    try {
      const { data, error } = await supabase
        .from('comunicados')
        .insert([comunicado])
        .select()
        .single();

      if (error) throw error;
      
      setComunicados(prev => [data, ...prev]);
      toast({
        title: "Sucesso",
        description: "Comunicado adicionado com sucesso"
      });
      
      return data;
    } catch (error) {
      console.error('Erro ao adicionar comunicado:', error);
      toast({
        title: "Erro",
        description: "Erro ao adicionar comunicado",
        variant: "destructive"
      });
      throw error;
    }
  };

  const updateComunicado = async (id: string, updates: Partial<Omit<Comunicado, 'id'>>) => {
    try {
      const { data, error } = await supabase
        .from('comunicados')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      setComunicados(prev => prev.map(c => c.id === id ? data : c));
      toast({
        title: "Sucesso",
        description: "Comunicado atualizado com sucesso"
      });
      
      return data;
    } catch (error) {
      console.error('Erro ao atualizar comunicado:', error);
      toast({
        title: "Erro",
        description: "Erro ao atualizar comunicado",
        variant: "destructive"
      });
      throw error;
    }
  };

  const deleteComunicado = async (id: string) => {
    try {
      const { error } = await supabase
        .from('comunicados')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setComunicados(prev => prev.filter(c => c.id !== id));
      toast({
        title: "Sucesso",
        description: "Comunicado excluído com sucesso"
      });
    } catch (error) {
      console.error('Erro ao excluir comunicado:', error);
      toast({
        title: "Erro",
        description: "Erro ao excluir comunicado",
        variant: "destructive"
      });
      throw error;
    }
  };

  useEffect(() => {
    fetchComunicados();
  }, []);

  return {
    comunicados,
    loading,
    addComunicado,
    updateComunicado,
    deleteComunicado,
    refetch: fetchComunicados
  };
};
