
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";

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

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  
  const itemVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
      variants={container}
      className="py-8"
    >
      <motion.div variants={itemVariant} className="text-center mb-12">
        <span className="inline-block mb-3 px-4 py-1.5 bg-blue-100 text-brand-blue rounded-full text-sm font-medium">
          Atualizações
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 font-montserrat">Notícias e Comunicados</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Fique por dentro das últimas atualizações e novidades da DIAGNOSTIC
        </p>
      </motion.div>

      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-8"
        variants={container}
      >
        {newsItems.map((newsItem, index) => (
          <motion.div key={index} variants={itemVariant}>
            <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 h-full hover:-translate-y-1 group">
              <div 
                className="h-48 w-full bg-cover bg-center transform group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: `url(${newsItem.image})` }}
              />
              <CardHeader className="pb-2 relative">
                <CardDescription className="flex items-center text-brand-blue">
                  <Calendar size={14} className="mr-2" /> {newsItem.date}
                </CardDescription>
                <CardTitle className="text-xl text-gray-900 group-hover:text-brand-blue transition-colors">
                  {newsItem.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">{newsItem.summary}</p>
              </CardContent>
              <CardFooter>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-brand-blue text-brand-blue hover:bg-brand-blue hover:text-white group"
                  asChild
                >
                  <Link to={newsItem.link} className="flex items-center">
                    Ler mais 
                    <ArrowRight size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      <motion.div className="mt-12 text-center" variants={itemVariant}>
        <Button 
          asChild
          className="bg-brand-blue hover:bg-blue-700 px-8 py-6 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
        >
          <Link to="/comunicados" className="text-base flex items-center">
            Ver todos os comunicados
            <ArrowRight size={18} className="ml-2" />
          </Link>
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default NewsSection;

