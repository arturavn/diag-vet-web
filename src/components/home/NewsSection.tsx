import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, CalendarDays, Loader2 } from "lucide-react";
import { useComunicados } from "@/hooks/useComunicados";

const NewsSection = () => {
  const { comunicados, loading } = useComunicados();
  const recentComunicados = comunicados.slice(0, 3);

  return (
    <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
        <span className="eyebrow">Atualizações</span>
        <h2 className="display-title mt-5">Notícias e comunicados.</h2>
        <p className="mt-6 max-w-sm leading-relaxed text-slate-600">Informações importantes para clientes, parceiros e profissionais da medicina veterinária.</p>
      </motion.div>

      <div className="border-t border-slate-200">
        {loading ? (
          <div className="flex items-center gap-3 py-12 text-slate-500">
            <Loader2 className="h-5 w-5 animate-spin" />
            Carregando comunicados...
          </div>
        ) : recentComunicados.length ? (
          recentComunicados.map((comunicado, index) => (
            <motion.article
              key={comunicado.id}
              className="group grid gap-5 border-b border-slate-200 py-7 sm:grid-cols-[90px_1fr_auto] sm:items-center"
              initial={{ opacity: 0, x: 18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.07 }}
            >
              <span className="flex items-center gap-2 text-xs font-medium text-slate-500"><CalendarDays className="h-4 w-4" />{comunicado.date}</span>
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-950 transition-colors group-hover:text-brand-blue">{comunicado.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-slate-500">{comunicado.summary}</p>
              </div>
              <Link to={`/comunicado/${comunicado.id}`} className="grid h-11 w-11 place-items-center border border-slate-200 text-slate-950 transition-all group-hover:border-brand-blue group-hover:bg-brand-blue group-hover:text-white" aria-label={`Ler ${comunicado.title}`}>
                <ArrowUpRight className="h-5 w-5" />
              </Link>
            </motion.article>
          ))
        ) : (
          <div className="border-b border-slate-200 py-12">
            <p className="font-display text-lg font-semibold text-slate-900">Nenhum comunicado no momento.</p>
            <p className="mt-2 text-sm text-slate-500">Novas atualizações serão publicadas aqui.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsSection;
