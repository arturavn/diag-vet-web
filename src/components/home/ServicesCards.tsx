
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
}

const ServiceCard = ({ title, description, icon, link }: ServiceCardProps) => {
  return (
    <Card className="card-hover border-t-4 border-t-brand-blue">
      <CardHeader className="pb-2 pt-6">
        <div className="mb-4 flex justify-center">
          <div className="rounded-full bg-brand-blue bg-opacity-10 p-3">{icon}</div>
        </div>
        <CardTitle className="text-center text-brand-blue">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-center text-muted-foreground">{description}</p>
      </CardContent>
      <CardFooter className="pt-0 justify-center">
        <Link to={link} className="text-brand-blue font-medium flex items-center hover:underline">
          Saiba mais <ArrowRight size={16} className="ml-1" />
        </Link>
      </CardFooter>
    </Card>
  );
};

const ServicesList = () => {
  const services = [
    {
      title: "Resultados Online",
      description: "Acesse os resultados dos exames do seu pet através da nossa plataforma online.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-blue"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><path d="M14 2v6h6"></path><path d="M16 13H8"></path><path d="M16 17H8"></path><path d="M10 9H8"></path></svg>,
      link: "/resultados",
    },
    {
      title: "Logística Nacional",
      description: "Serviço de coleta e transporte de amostras em todo o território nacional.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-blue"><rect width="16" height="12" x="4" y="4" rx="2"></rect><path d="M10 4v4"></path><path d="M14 4v4"></path><path d="M10 16v4"></path><path d="M14 16v4"></path><path d="M4 10h16"></path><path d="M4 14h16"></path></svg>,
      link: "/servicos#logistica",
    },
    {
      title: "Testes Leishmaniose",
      description: "Diagnóstico preciso para leishmaniose em cães com múltiplas metodologias.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-blue"><path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5h0c-1.4 0-2.5-1.1-2.5-2.5V15"></path><path d="M8.5 15H2.3C1.6 15 1 14.4 1 13.7V9.8c0-.4.2-.8.4-1.1L6.9 2"></path><path d="M23 9.9V6.7c0-.4-.2-.8-.4-1.1L19 2"></path><path d="M19 5h1"></path><path d="M5 5H4"></path><path d="M4 9h20"></path></svg>,
      link: "/exames/leishmaniose",
    },
    {
      title: "Biologia Molecular",
      description: "Exames avançados utilizando técnicas de PCR e sequenciamento genético.",
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-brand-blue"><path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2"></path><path d="M18 14h-8"></path><path d="M15 18h-5"></path><path d="M10 6h8v4h-8z"></path></svg>,
      link: "/exames/biologia-molecular",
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
          link={service.link}
        />
      ))}
    </div>
  );
};

export default ServicesList;
