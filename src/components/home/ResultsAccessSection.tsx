
import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { User, FileText, Laptop, Clock } from "lucide-react";

const ResultsAccessSection = () => {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-50 to-blue-100">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-brand-blue mb-4">
              Acesso Rápido a Resultados
            </h2>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              Disponibilizamos seus resultados de forma rápida, segura e eficiente.
              Acesse nossa plataforma digital ou baixe o app.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-white shadow-lg border-0 transition-transform hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-blue-100 text-brand-blue mb-4">
                  <Laptop size={28} />
                </div>
                <h3 className="text-lg font-semibold mb-2">Plataforma Web</h3>
                <p className="text-gray-600 mb-4">
                  Acesse todos os seus resultados diretamente do seu computador ou dispositivo.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-0 transition-transform hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-blue-100 text-brand-blue mb-4">
                  <FileText size={28} />
                </div>
                <h3 className="text-lg font-semibold mb-2">Laudos Completos</h3>
                <p className="text-gray-600 mb-4">
                  Visualize e baixe laudos completos com todas as informações necessárias.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-0 transition-transform hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-blue-100 text-brand-blue mb-4">
                  <Clock size={28} />
                </div>
                <h3 className="text-lg font-semibold mb-2">Agilidade</h3>
                <p className="text-gray-600 mb-4">
                  Receba seus resultados assim que estiverem prontos, com notificações automáticas.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white shadow-lg border-0 transition-transform hover:-translate-y-1 hover:shadow-xl">
              <CardContent className="p-6 text-center">
                <div className="inline-flex items-center justify-center h-14 w-14 rounded-full bg-blue-100 text-brand-blue mb-4">
                  <User size={28} />
                </div>
                <h3 className="text-lg font-semibold mb-2">Acesso Seguro</h3>
                <p className="text-gray-600 mb-4">
                  Suas informações estão protegidas com nosso sistema de autenticação seguro.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="bg-brand-blue rounded-2xl shadow-xl p-8 text-white">
            <div className="grid grid-cols-1 md:grid-cols-5 gap-6 items-center">
              <div className="md:col-span-3">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">
                  Acesse seus resultados agora
                </h3>
                <p className="mb-6 md:mb-0 opacity-90">
                  Entre em nossa plataforma digital para visualizar seus resultados de exames. 
                  Rápido, seguro e com informações detalhadas.
                </p>
              </div>
              <div className="md:col-span-2 flex flex-col sm:flex-row gap-3 justify-end">
                <Button size="lg" className="bg-white text-brand-blue hover:bg-gray-100" asChild>
                  <Link to="/resultados">
                    <User className="mr-2 h-5 w-5" />
                    Área do Cliente
                  </Link>
                </Button>
                <Button size="lg" variant="secondary" asChild>
                  <Link to="/resultados/ajuda">
                    Saiba Mais
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsAccessSection;
