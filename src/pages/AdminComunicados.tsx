
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ComunicadosAdmin from "@/components/admin/ComunicadosAdmin";
import AdminAuthCheck from "@/components/admin/AdminAuthCheck";

const AdminComunicados = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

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
              
              <ComunicadosAdmin />
            </div>
          )}
        </div>
      </main>
      
      <Footer />
    </div>
  );
};

export default AdminComunicados;
