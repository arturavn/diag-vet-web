
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, Edit, Trash2, Save, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface Comunicado {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
}

interface ComunicadosAdminProps {
  comunicados: Comunicado[];
  onAdd: (comunicado: Omit<Comunicado, 'id'>) => void;
  onEdit: (id: string, comunicado: Omit<Comunicado, 'id'>) => void;
  onDelete: (id: string) => void;
}

const ComunicadosAdmin = ({ comunicados, onAdd, onEdit, onDelete }: ComunicadosAdminProps) => {
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    summary: '',
    image: ''
  });
  const { toast } = useToast();

  const resetForm = () => {
    setFormData({ title: '', date: '', summary: '', image: '' });
    setIsAdding(false);
    setEditingId(null);
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.date || !formData.summary) {
      toast({
        title: "Erro",
        description: "Preencha todos os campos obrigatórios",
        variant: "destructive"
      });
      return;
    }

    if (editingId) {
      onEdit(editingId, formData);
      toast({
        title: "Sucesso",
        description: "Comunicado atualizado com sucesso"
      });
    } else {
      onAdd(formData);
      toast({
        title: "Sucesso",
        description: "Comunicado adicionado com sucesso"
      });
    }
    resetForm();
  };

  const startEditing = (comunicado: Comunicado) => {
    setFormData({
      title: comunicado.title,
      date: comunicado.date,
      summary: comunicado.summary,
      image: comunicado.image
    });
    setEditingId(comunicado.id);
    setIsAdding(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este comunicado?')) {
      onDelete(id);
      toast({
        title: "Sucesso",
        description: "Comunicado excluído com sucesso"
      });
    }
  };

  return (
    <Card className="mt-8">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-xl">Gerenciar Comunicados</CardTitle>
          {!isAdding && !editingId && (
            <Button onClick={() => setIsAdding(true)} className="flex items-center gap-2">
              <Plus size={16} />
              Novo Comunicado
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {(isAdding || editingId) && (
          <div className="border rounded-lg p-4 mb-6 bg-gray-50">
            <h3 className="font-semibold mb-4">
              {editingId ? 'Editar Comunicado' : 'Novo Comunicado'}
            </h3>
            <div className="space-y-4">
              <div>
                <Label htmlFor="title">Título *</Label>
                <Input
                  id="title"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Título do comunicado"
                />
              </div>
              <div>
                <Label htmlFor="date">Data *</Label>
                <Input
                  id="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  placeholder="DD/MM/AAAA"
                />
              </div>
              <div>
                <Label htmlFor="image">URL da Imagem</Label>
                <Input
                  id="image"
                  value={formData.image}
                  onChange={(e) => setFormData({...formData, image: e.target.value})}
                  placeholder="https://exemplo.com/imagem.jpg"
                />
              </div>
              <div>
                <Label htmlFor="summary">Resumo *</Label>
                <Textarea
                  id="summary"
                  value={formData.summary}
                  onChange={(e) => setFormData({...formData, summary: e.target.value})}
                  placeholder="Resumo do comunicado"
                  rows={4}
                />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleSubmit} className="flex items-center gap-2">
                  <Save size={16} />
                  {editingId ? 'Atualizar' : 'Salvar'}
                </Button>
                <Button variant="outline" onClick={resetForm} className="flex items-center gap-2">
                  <X size={16} />
                  Cancelar
                </Button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-4">
          <h3 className="font-semibold">Comunicados Existentes</h3>
          {comunicados.length === 0 ? (
            <p className="text-gray-500">Nenhum comunicado cadastrado</p>
          ) : (
            comunicados.map((comunicado) => (
              <div key={comunicado.id} className="border rounded-lg p-4 flex justify-between items-start">
                <div className="flex-1">
                  <h4 className="font-medium">{comunicado.title}</h4>
                  <p className="text-sm text-gray-600">{comunicado.date}</p>
                  <p className="text-sm text-gray-700 mt-1">{comunicado.summary.substring(0, 100)}...</p>
                </div>
                <div className="flex gap-2 ml-4">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => startEditing(comunicado)}
                    className="flex items-center gap-1"
                  >
                    <Edit size={14} />
                    Editar
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDelete(comunicado.id)}
                    className="flex items-center gap-1 text-red-600 hover:text-red-700"
                  >
                    <Trash2 size={14} />
                    Excluir
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ComunicadosAdmin;
