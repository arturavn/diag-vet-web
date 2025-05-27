
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  whatsappMessage: string;
  index: number;
}

const ServiceCard = ({ title, description, icon, whatsappMessage, index }: ServiceCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
    >
      <Card className="overflow-hidden bg-white border-none shadow-lg hover:shadow-xl transition-all duration-300 h-full group">
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-brand-blue to-blue-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
        <CardContent className="p-8">
          <div className="mb-6 flex justify-center">
            <div className="rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 p-4 text-brand-blue transform group-hover:scale-110 transition-transform duration-300">
              {icon}
            </div>
          </div>
          <h3 className="text-xl font-bold text-center text-gray-900 mb-3 group-hover:text-brand-blue transition-colors duration-300">
            {title}
          </h3>
          <p className="text-center text-gray-600">{description}</p>
        </CardContent>
        <CardFooter className="p-6 pt-0 justify-center">
          <a 
            href={`https://wa.me/5561996490628?text=${encodeURIComponent(whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-blue font-medium flex items-center hover:underline group-hover:translate-x-1 transition-transform duration-300"
          >
            Saiba mais <ArrowRight size={16} className="ml-1 group-hover:ml-2 transition-all duration-300" />
          </a>
        </CardFooter>
      </Card>
    </motion.div>
  );
};

const ServicesList = () => {
  const services = [
    {
      title: "Resultados Online",
      description: "Acesse os resultados dos exames do seu pet através da nossa plataforma online.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><path d="M16 13H8"></path><path d="M16 17H8"></path><path d="M10 9H8"></path></svg>,
      whatsappMessage: "Olá! Gostaria de mais informações sobre o acesso aos resultados online do DIAGNOSTIC.",
    },
    {
      title: "Logística Nacional",
      description: "Serviço de coleta e transporte de amostras em todo o território nacional.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="12" x="4" y="4" rx="2"></rect><path d="M10 4v4"></path><path d="M14 4v4"></path><path d="M10 16v4"></path><path d="M14 16v4"></path><path d="M4 10h16"></path><path d="M4 14h16"></path></svg>,
      whatsappMessage: "Olá! Gostaria de mais informações sobre os serviços de logística nacional do DIAGNOSTIC.",
    },
    {
      title: "Testes Leishmaniose",
      description: "Diagnóstico preciso para leishmaniose em cães com múltiplas metodologias.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5h0c-1.4 0-2.5-1.1-2.5-2.5V15"></path><path d="M8.5 15H2.3C1.6 15 1 14.4 1 13.7V9.8c0-.4.2-.8.4-1.1L6.9 2"></path><path d="M23 9.9V6.7c0-.4-.2-.8-.4-1.1L19 2"></path><path d="M19 5h1"></path><path d="M5 5H4"></path><path d="M4 9h20"></path></svg>,
      whatsappMessage: "Olá! Gostaria de mais informações sobre os testes de leishmaniose do DIAGNOSTIC.",
    },
    {
      title: "Biologia Molecular",
      description: "Exames avançados utilizando técnicas de PCR e sequenciamento genético.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path><path d="M18 14h-8"></path><path d="M15 18h-5"></path><path d="M10 6h8v4h-8z"></path></svg>,
      whatsappMessage: "Olá! Gostaria de mais informações sobre os exames de biologia molecular do DIAGNOSTIC.",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service, index) => (
        <ServiceCard
          key={index}
          title={service.title}
          description={service.description}
          icon={service.icon}
          whatsappMessage={service.whatsappMessage}
          index={index}
        />
      ))}
    </div>
  );
};

export default ServicesList;
