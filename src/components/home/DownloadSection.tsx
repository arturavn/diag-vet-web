import { Link } from "react-router-dom";
import { ArrowUpRight, FilePenLine, LockKeyhole } from "lucide-react";
import { motion } from "framer-motion";
import { formTemplates } from "@/data/formTemplates";

const DownloadSection = () => (
  <div>
    <div className="grid gap-8 border-b border-slate-200 pb-12 lg:grid-cols-[1fr_420px] lg:items-end">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <span className="eyebrow">Requisições digitais</span>
        <h2 className="display-title mt-5 max-w-3xl">Do preenchimento ao PDF, sem perder o padrão oficial.</h2>
      </motion.div>
      <div>
        <p className="text-lg leading-relaxed text-slate-600">
          Escolha a requisição, preencha os dados e gere o documento pronto para impressão e assinatura.
        </p>
        <div className="mt-5 flex items-center gap-3 text-sm font-medium text-emerald-800">
          <LockKeyhole className="h-4 w-4" />
          Os dados permanecem somente no seu dispositivo.
        </div>
      </div>
    </div>

    <motion.div
      className="grid border-l border-slate-200 lg:grid-cols-2"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
    >
      {formTemplates.map((template, index) => (
        <motion.article
          key={template.id}
          variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0 } }}
          className={`group grid min-h-[290px] grid-cols-[100px_1fr] border-b border-r border-slate-200 bg-white transition-colors hover:bg-[#f2f7fb] sm:grid-cols-[150px_1fr] ${index === formTemplates.length - 1 ? "lg:col-span-2" : ""}`}
        >
          <div className="relative overflow-hidden border-r border-slate-200 bg-slate-100">
            <img
              src={template.previewPath}
              alt={`Prévia de ${template.shortTitle}`}
              className="h-full w-full object-cover object-top grayscale-[15%] transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071b2c]/45 to-transparent" />
            <span className="absolute bottom-4 left-4 font-display text-xs font-bold tracking-[0.14em] text-white">0{index + 1}</span>
          </div>
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-brand-blue">{template.audience}</span>
              <span className="text-xs text-slate-400">{template.pages} pág.</span>
            </div>
            <FilePenLine className="mt-9 h-6 w-6 text-brand-blue" strokeWidth={1.6} />
            <h3 className="mt-4 max-w-sm font-display text-xl font-semibold leading-tight text-slate-950">{template.shortTitle}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-500">{template.description}</p>
            <Link
              to={`/formularios/${template.id}`}
              className="mt-auto inline-flex w-fit items-center gap-2 border-b border-slate-300 pt-7 pb-1 text-sm font-bold text-slate-950 transition-colors hover:border-brand-blue hover:text-brand-blue"
            >
              Preencher formulário
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </motion.article>
      ))}
    </motion.div>
  </div>
);

export default DownloadSection;
