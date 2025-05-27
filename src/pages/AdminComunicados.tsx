
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ComunicadosAdmin from "@/components/admin/ComunicadosAdmin";
import AdminAuthCheck from "@/components/admin/AdminAuthCheck";

interface Comunicado {
  id: string;
  title: string;
  date: string;
  summary: string;
  image: string;
}

const AdminComunicados = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [comunicados, setComunicados] = useState<Comunicado[]>([
    {
      id: "1",
      title: "Novas técnicas de diagnóstico para parasitoses",
      date: "20/05/2023",
      summary: "A DIAGNOSTIC implementa novas técnicas para diagnóstico de parasitoses em pequenos animais, aumentando a precisão e reduzindo o tempo de liberação dos resultados.",
      image: "https://images.unsplash.com/photo-1452960962994-acf4fd70b632"
    },
    {
      id: "2",
      title: "Ampliação da rede de logística para amostras",
      date: "12/04/2023",
      summary: "A partir de junho, nossa rede de coleta e transporte de amostras passa a atender mais 50 cidades em todo o Brasil, facilitando o acesso aos nossos serviços.",
      image: "https://images.unsplash.com/photo-1439886183900-e79ec0057170"
    },
    {
      id: "3",
      title: "Acreditação internacional para exames moleculares",
      date: "03/03/2023",
      summary: "Nossa equipe de Biologia Molecular acaba de receber acreditação internacional, confirmando a excelência técnica e qualidade dos nossos exames.",
      image: "https://images.unsplash.com/photo-1441057206919-63d19fac2369"
    }
  ]);

  const handleAddComunicado = (newComunicado: Omit<Comunicado, 'id'>) => {
    const comunicado: Comunicado = {
      ...newComunicado,
      id: Date.now().toString(),
      image: newComunicado.image || "https://images.unsplash.com/photo-1452960962994-acf4fd70b632"
    };
    setComunicados([comunicado, ...comunicados]);
  };

  const handleEditComunicado = (id: string, updatedComunicado: Omit<Comunicado, 'id'>) => {
    setComunicados(comunicados.map(c => 
      c.id === id 
        ? { ...updatedComunicado, id, image: updatedComunicado.image || c.image }
        : c
    ));
  };

  const handleDeleteComunicado = (id: string) => {
    setComunicados(comunicados.filter(c => c.id !== id));
  };

  const handleAuthentication = () => {
    setIsAuthenticated(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow pt-24">
        <div className="container mx-auto px-4 py-16">
          {!isAuthenticated ? (
            <AdminAuthCheck onAuth={handleAuthentication} />
          ) : (
            <div>
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2 font-montserrat">
                    Administração de Comunicados
                  </h1>
                  <p className="text-lg text-gray-600">
                    Gerencie os comunicados do site
                  </p>
                </div>
                <Button variant="outline" onClick={() => window.location.href = '/comunicados'}>
                  Ver Comunicados Públicos
                </Button>
              </div>
              
              <ComunicadosAdmin
                comunicados={comunicados}
                onAdd={handleAddComunicado}
                onEdit={handleEditComunicado}
                onDelete={handleDeleteComunicado}
              />
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AdminComunicados;
