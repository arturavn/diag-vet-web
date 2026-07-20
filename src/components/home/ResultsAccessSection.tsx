import { ArrowUpRight, Check, Clock3, FileCheck2, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const advantages = [
  { icon: FileCheck2, title: "Laudos completos", text: "Informações organizadas para apoiar a conduta veterinária." },
  { icon: Clock3, title: "Mais agilidade", text: "Resultados disponíveis assim que a análise for concluída." },
  { icon: ShieldCheck, title: "Acesso protegido", text: "Ambiente individual e seguro para cada cliente." },
];

const ResultsAccessSection = () => (
  <section className="section-space overflow-hidden bg-[#071b2c] text-white">
    <div className="site-container grid items-stretch gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
      <motion.div
        className="relative min-h-[440px] overflow-hidden bg-slate-900 lg:min-h-[660px]"
        initial={{ opacity: 0, x: -24 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.7 }}
      >
        <img
          src="/images/site/hero-laboratorio-pet.png"
          alt="Profissional em laboratório veterinário junto a um cão"
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#071b2c]/95 via-[#071b2c]/15 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 p-7 sm:p-10">
          <div className="inline-flex items-center gap-2 border border-white/20 bg-[#071b2c]/65 px-4 py-3 text-sm backdrop-blur-md">
            <span className="grid h-6 w-6 place-items-center bg-[#54bc72] text-[#071b2c]"><Check className="h-4 w-4" /></span>
            Plataforma disponível 24 horas por dia
          </div>
        </div>
      </motion.div>

      <motion.div
        className="flex flex-col justify-center"
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
      >
        <span className="eyebrow text-[#6fd18b] before:bg-[#6fd18b]">Resultados digitais</span>
        <h2 className="display-title mt-6 max-w-2xl text-white">Informação certa, no tempo da decisão clínica.</h2>
        <p className="mt-7 max-w-xl text-lg leading-relaxed text-slate-300">
          Consulte, visualize e baixe seus resultados em um ambiente digital simples, rápido e preparado para a rotina do médico-veterinário.
        </p>

        <div className="mt-12 divide-y divide-white/10 border-y border-white/10">
          {advantages.map(({ icon: Icon, title, text }) => (
            <div key={title} className="grid gap-4 py-6 sm:grid-cols-[48px_150px_1fr] sm:items-center">
              <Icon className="h-6 w-6 text-[#6fd18b]" strokeWidth={1.6} />
              <h3 className="font-display text-base font-semibold">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{text}</p>
            </div>
          ))}
        </div>

        <a
          href="https://portal2.softeasy.com.br:444/?token=134"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex w-fit items-center gap-3 bg-white px-7 py-4 text-sm font-bold text-[#071b2c] transition-colors hover:bg-[#6fd18b]"
        >
          Acessar área do cliente
          <ArrowUpRight className="h-5 w-5" />
        </a>
      </motion.div>
    </div>
  </section>
);

export default ResultsAccessSection;
