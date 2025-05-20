
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const NewsSection = () => {
  const newsItems = [
    {
      title: "Novas técnicas de diagnóstico para parasitoses",
      date: "20/05/2023",
      summary: "A DIAGNOSTIC implementa novas técnicas para diagnóstico de parasitoses em pequenos animais, aumentando a precisão e reduzindo o tempo de liberação dos resultados.",
      image: "https://images.unsplash.com/photo-1452960962994-acf4fd70b632",
      link: "/comunicados/1"
    },
    {
      title: "Ampliação da rede de logística para amostras",
      date: "12/04/2023",
      summary: "A partir de junho, nossa rede de coleta e transporte de amostras passa a atender mais 50 cidades em todo o Brasil, facilitando o acesso aos nossos serviços.",
      image: "https://images.unsplash.com/photo-1439886183900-e79ec0057170",
      link: "/comunicados/2"
    },
    {
      title: "Acreditação internacional para exames moleculares",
      date: "03/03/2023",
      summary: "Nossa equipe de Biologia Molecular acaba de receber acreditação internacional, confirmando a excelência técnica e qualidade dos nossos exames.",
      image: "https://images.unsplash.com/photo-1441057206919-63d19fac2369",
      link: "/comunicados/3"
    }
  ];

  return (
    <div>
      <h2 className="section-title">Notícias e Comunicados</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {newsItems.map((item, index) => (
          <Card key={index} className="card-hover overflow-hidden">
            <div 
              className="h-48 w-full bg-cover bg-center"
              style={{ backgroundImage: `url(${item.image})` }}
            />
            <CardHeader className="pb-2">
              <CardDescription>{item.date}</CardDescription>
              <CardTitle className="text-lg text-brand-blue">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{item.summary}</p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" size="sm" asChild>
                <Link to={item.link}>Ler mais</Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      <div className="mt-8 text-center">
        <Button asChild>
          <Link to="/comunicados">Ver todos os comunicados</Link>
        </Button>
      </div>
    </div>
  );
};

export default NewsSection;
