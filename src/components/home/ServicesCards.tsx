import { ArrowUpRight, ClipboardCheck, Dna, Microscope, Truck } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Resultados online",
    description: "Laudos disponíveis com rapidez, segurança e acesso facilitado para a rotina clínica.",
    icon: ClipboardCheck,
    whatsappMessage: "Olá! Gostaria de mais informações sobre o acesso aos resultados online do DIAGNOSTIC.",
  },
  {
    title: "Logística nacional",
    description: "Coleta e transporte de amostras com suporte especializado em todo o território nacional.",
    icon: Truck,
    whatsappMessage: "Olá! Gostaria de mais informações sobre os serviços de logística nacional do DIAGNOSTIC.",
  },
  {
    title: "Testes de leishmaniose",
    description: "Investigação diagnóstica precisa por diferentes metodologias para uma decisão clínica segura.",
    icon: Microscope,
    whatsappMessage: "Olá! Gostaria de mais informações sobre os testes de leishmaniose do DIAGNOSTIC.",
  },
  {
    title: "Biologia molecular",
    description: "Análises avançadas em PCR e sequenciamento, conduzidas por uma equipe altamente qualificada.",
    icon: Dna,
    whatsappMessage: "Olá! Gostaria de mais informações sobre os exames de biologia molecular do DIAGNOSTIC.",
  },
];

const ServicesList = () => (
  <motion.div
    className="grid border-l border-t border-slate-200 md:grid-cols-2"
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.15 }}
    variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
  >
    {services.map((service, index) => {
      const Icon = service.icon;

      return (
        <motion.article
          key={service.title}
          variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0 } }}
          className="group relative min-h-[300px] overflow-hidden border-b border-r border-slate-200 bg-white p-7 transition-colors duration-500 hover:bg-[#f2f7fb] sm:p-10"
        >
          <span className="absolute right-7 top-7 font-display text-xs font-bold tracking-[0.16em] text-slate-400">
            0{index + 1}
          </span>
          <div className="mb-14 grid h-12 w-12 place-items-center border border-slate-200 bg-white text-brand-blue transition-all duration-500 group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white">
            <Icon className="h-6 w-6" strokeWidth={1.7} />
          </div>
          <h3 className="max-w-sm font-display text-2xl font-semibold leading-tight text-slate-950">{service.title}</h3>
          <p className="mt-4 max-w-md leading-relaxed text-slate-600">{service.description}</p>
          <a
            href={`https://wa.me/5561996490628?text=${encodeURIComponent(service.whatsappMessage)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 border-b border-slate-300 pb-1 text-sm font-bold text-slate-950 transition-colors hover:border-brand-blue hover:text-brand-blue"
          >
            Falar com a equipe
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.article>
      );
    })}
  </motion.div>
);

export default ServicesList;
