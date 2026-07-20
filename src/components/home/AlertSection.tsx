import { useState } from "react";
import { FlaskConical, X } from "lucide-react";

const AlertSection = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <aside className="border-y border-slate-200 bg-white" aria-label="Orientação para envio de amostras">
      <div className="site-container flex items-start gap-4 py-5 sm:items-center">
        <div className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center bg-brand-blue text-white sm:mt-0">
          <FlaskConical className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1 sm:flex sm:items-center sm:gap-5">
          <p className="font-display text-sm font-bold uppercase tracking-[0.12em] text-slate-950">Envio de amostras</p>
          <span className="my-2 hidden h-5 w-px bg-slate-200 sm:block" />
          <p className="max-w-4xl text-sm leading-relaxed text-slate-600">
            Encaminhe todas as amostras na temperatura adequada e acompanhadas da requisição correspondente.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setVisible(false)}
          className="grid h-9 w-9 shrink-0 place-items-center text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-900"
          aria-label="Fechar aviso"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
};

export default AlertSection;
