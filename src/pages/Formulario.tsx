import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, Download, FileCheck2, Loader2, LockKeyhole, ZoomIn } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { getFormTemplate, type FormField } from "@/data/formTemplates";
import type { FormValues } from "@/lib/generateFilledPdf";

const Field = ({
  field,
  value,
  error,
  onChange,
}: {
  field: FormField;
  value: string | string[];
  error?: string;
  onChange: (value: string | string[]) => void;
}) => {
  const id = `field-${field.id}`;
  const baseClass = error ? "rounded-none border-red-400 bg-slate-50 focus-visible:ring-red-300" : "rounded-none border-slate-200 bg-slate-50 focus-visible:ring-brand-blue/30";

  if (field.type === "radio") {
    return (
      <fieldset id={id} className={`${field.fullWidth ? "md:col-span-2" : ""} space-y-2`}>
        <legend className="text-sm font-medium text-slate-800">
          {field.label}{field.required && <span className="ml-1 text-red-500">*</span>}
        </legend>
        <div className="flex flex-wrap gap-2">
          {field.options?.map((item) => (
            <label
              key={item.value}
              className={`cursor-pointer border px-4 py-2 text-sm transition-colors ${
                value === item.value
                  ? "border-brand-blue bg-brand-blue text-white"
                  : "border-slate-200 bg-white text-slate-700 hover:border-brand-blue/40"
              }`}
            >
              <input
                className="sr-only"
                type="radio"
                name={field.id}
                value={item.value}
                checked={value === item.value}
                onChange={() => onChange(item.value)}
              />
              {item.label}
            </label>
          ))}
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </fieldset>
    );
  }

  if (field.type === "checkboxes") {
    const selected = Array.isArray(value) ? value : [];
    const groups = field.options?.reduce<Record<string, typeof field.options>>((result, item) => {
      const key = item.group ?? "Outros";
      result[key] = [...(result[key] ?? []), item];
      return result;
    }, {}) ?? {};

    return (
      <fieldset id={id} className="md:col-span-2 space-y-4">
        <legend className="text-sm font-medium text-slate-800">
          {field.label}{field.required && <span className="ml-1 text-red-500">*</span>}
        </legend>
        <div className="grid gap-4 lg:grid-cols-2">
          {Object.entries(groups).map(([group, items]) => (
            <div key={group} className="border border-slate-200 bg-slate-50/70 p-4">
              <h3 className="mb-3 text-sm font-semibold text-slate-900">{group}</h3>
              <div className="space-y-2">
                {items?.map((item) => {
                  const checked = selected.includes(item.value);
                  return (
                    <label key={item.value} className="flex cursor-pointer items-start gap-3 text-sm text-slate-700">
                      <input
                        type="checkbox"
                        className="mt-0.5 h-4 w-4 rounded border-slate-300 text-brand-blue focus:ring-brand-blue"
                        checked={checked}
                        onChange={() => onChange(checked ? selected.filter((entry) => entry !== item.value) : [...selected, item.value])}
                      />
                      <span>{item.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-slate-500">{selected.length} exame(s) selecionado(s)</p>
        {error && <p className="text-xs text-red-600">{error}</p>}
      </fieldset>
    );
  }

  return (
    <div id={id} className={`${field.fullWidth ? "md:col-span-2" : ""} space-y-2`}>
      <Label htmlFor={`${id}-input`} className="text-slate-800">
        {field.label}{field.required && <span className="ml-1 text-red-500">*</span>}
      </Label>
      {field.type === "textarea" ? (
        <Textarea
          id={`${id}-input`}
          value={typeof value === "string" ? value : ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.placeholder}
          rows={3}
          className={baseClass}
          aria-invalid={Boolean(error)}
        />
      ) : (
        <Input
          id={`${id}-input`}
          type={field.type === "date" ? "text" : field.type}
          value={typeof value === "string" ? value : ""}
          onChange={(event) => onChange(event.target.value)}
          placeholder={field.type === "date" ? "dd/mm/aaaa" : field.placeholder}
          inputMode={field.type === "date" ? "numeric" : undefined}
          className={baseClass}
          aria-invalid={Boolean(error)}
        />
      )}
      {field.helper && <p className="text-xs leading-relaxed text-slate-500">{field.helper}</p>}
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  );
};

const Formulario = () => {
  const { id } = useParams();
  const template = getFormTemplate(id);
  const { toast } = useToast();
  const [values, setValues] = useState<FormValues>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generating, setGenerating] = useState(false);

  const requiredFields = useMemo(() => template?.sections.flatMap((section) => section.fields).filter((field) => field.required) ?? [], [template]);
  const completedRequired = requiredFields.filter((field) => {
    const value = values[field.id];
    return Array.isArray(value) ? value.length > 0 : Boolean(value?.trim());
  }).length;

  if (!template) return <Navigate to="/#formularios" replace />;

  const update = (field: string, value: string | string[]) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};
    const allFields = template.sections.flatMap((section) => section.fields);
    requiredFields.forEach((field) => {
      const value = values[field.id];
      const empty = Array.isArray(value) ? value.length === 0 : !value?.trim();
      if (empty) nextErrors[field.id] = "Preencha este campo para continuar.";
    });
    allFields.filter((field) => field.type === "date").forEach((field) => {
      const value = values[field.id];
      if (typeof value === "string" && value.trim() && !/^\d{2}\/\d{2}\/\d{4}$/.test(value)) nextErrors[field.id] = "Use o formato dd/mm/aaaa.";
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      document.getElementById(`field-${Object.keys(nextErrors)[0]}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      toast({ title: "Revise os campos obrigatórios", description: "Há informações necessárias antes de gerar o PDF.", variant: "destructive" });
      return;
    }

    try {
      setGenerating(true);
      const { generateFilledPdf } = await import("@/lib/generateFilledPdf");
      await generateFilledPdf(template, values);
      toast({ title: "PDF gerado com sucesso", description: "O arquivo preserva o modelo original enviado pelo laboratório." });
    } catch (error) {
      console.error(error);
      toast({ title: "Não foi possível gerar o PDF", description: "Tente novamente ou entre em contato com o laboratório.", variant: "destructive" });
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f6f9fb]">
      <Navbar />
      <main className="pb-24 pt-[148px]">
        <div className="site-container">
          <Link to="/#formularios" className="mb-9 inline-flex items-center border-b border-slate-300 pb-1 text-sm font-bold text-slate-600 transition-colors hover:border-brand-blue hover:text-brand-blue">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Voltar aos formulários
          </Link>

          <div className="mb-12 grid gap-7 border-b border-slate-200 pb-10 lg:grid-cols-[1fr_390px] lg:items-end">
            <div>
              <span className="eyebrow">{template.audience}</span>
              <h1 className="mt-5 max-w-4xl font-display text-4xl font-semibold leading-[1.04] tracking-[-0.04em] text-slate-950 md:text-5xl">{template.title}</h1>
              <p className="mt-4 max-w-3xl text-lg text-slate-600">{template.description}</p>
            </div>
            <div className="flex items-center gap-3 border border-emerald-200 bg-emerald-50 px-5 py-4 text-sm text-emerald-800">
              <LockKeyhole className="h-5 w-5 shrink-0" />
              <span>Seus dados são processados apenas neste dispositivo.</span>
            </div>
          </div>

          <div className="grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_390px]">
            <form onSubmit={handleSubmit} className="space-y-6">
              {template.sections.map((section) => (
                <section key={section.title} className="border border-slate-200 bg-white p-6 md:p-8">
                  <div className="mb-6 flex items-start gap-3">
                    <div className="mt-0.5 bg-brand-blue p-2 text-white"><Check className="h-5 w-5" /></div>
                    <div>
                      <h2 className="font-display text-xl font-semibold text-slate-950">{section.title}</h2>
                      {section.description && <p className="mt-1 text-sm leading-relaxed text-slate-500">{section.description}</p>}
                    </div>
                  </div>
                  {section.fields.length > 0 && (
                    <div className="grid gap-5 md:grid-cols-2">
                      {section.fields.map((field) => (
                        <Field
                          key={field.id}
                          field={field}
                          value={values[field.id] ?? (field.type === "checkboxes" ? [] : "")}
                          error={errors[field.id]}
                          onChange={(value) => update(field.id, value)}
                        />
                      ))}
                    </div>
                  )}
                </section>
              ))}

              <div className="sticky bottom-4 z-20 border border-slate-200 bg-white/95 p-4 shadow-[0_18px_55px_rgba(7,27,43,0.14)] backdrop-blur md:flex md:items-center md:justify-between md:p-5">
                <div className="mb-4 md:mb-0">
                  <p className="text-sm font-medium text-slate-900">{completedRequired} de {requiredFields.length} campos obrigatórios preenchidos</p>
                  <p className="text-xs text-slate-500">Revise as informações antes de baixar.</p>
                </div>
                <Button type="submit" size="lg" disabled={generating} className="w-full rounded-none bg-brand-blue px-8 hover:bg-[#071b2c] md:w-auto">
                  {generating ? <Loader2 className="mr-2 h-5 w-5 animate-spin" /> : <Download className="mr-2 h-5 w-5" />}
                  {generating ? "Gerando PDF..." : "Baixar PDF preenchido"}
                </Button>
              </div>
            </form>

            <aside className="space-y-5 xl:sticky xl:top-32">
              <div className="overflow-hidden border border-slate-200 bg-white">
                <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                  <div>
                    <p className="font-medium text-slate-900">Modelo original</p>
                    <p className="text-xs text-slate-500">{template.pages} página(s) • sem alteração visual</p>
                  </div>
                  <a href={template.pdfPath} target="_blank" rel="noreferrer" className="p-2 text-slate-500 hover:bg-slate-100 hover:text-brand-blue" aria-label="Abrir modelo em tamanho maior">
                    <ZoomIn className="h-5 w-5" />
                  </a>
                </div>
                <img src={template.previewPath} alt={`Prévia do modelo ${template.shortTitle}`} className="w-full bg-slate-100 object-contain" />
              </div>
              <div className="border border-blue-100 bg-blue-50 p-5">
                <div className="flex gap-3">
                  <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-blue" />
                  <div className="text-sm text-slate-700">
                    <p className="font-semibold text-slate-900">Como o arquivo é criado</p>
                    <p className="mt-1 leading-relaxed">O documento original é mantido e seus dados são posicionados sobre os campos correspondentes. Áreas de uso exclusivo do laboratório permanecem vazias.</p>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Formulario;
