import { motion } from "framer-motion";

const images = [
  {
    src: "/images/site/hero-laboratorio-pet.png",
    alt: "Equipe veterinária analisando uma amostra no laboratório",
    label: "Análises clínicas",
    detail: "Tecnologia e interpretação especializada",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/site/hero-equinos.png",
    alt: "Médica-veterinária com cavalo durante atendimento de campo",
    label: "Saúde equina",
    detail: "Suporte para alta performance",
    className: "",
  },
  {
    src: "/images/site/hero-producao.png",
    alt: "Médica-veterinária acompanhando gado leiteiro",
    label: "Produção animal",
    detail: "Diagnóstico que chega ao campo",
    className: "",
  },
];

const ExpertiseGallery = () => (
  <section className="section-space bg-white">
    <div className="site-container">
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="eyebrow">Atuação completa</span>
          <h2 className="display-title mt-5">Um laboratório conectado a diferentes realidades.</h2>
        </motion.div>
        <p className="max-w-2xl text-lg leading-relaxed text-slate-600 lg:justify-self-end">
          Da clínica de pequenos animais ao atendimento de campo, combinamos estrutura laboratorial, conhecimento técnico e suporte próximo em cada etapa do diagnóstico.
        </p>
      </div>

      <div className="mt-14 grid auto-rows-[255px] gap-3 md:grid-cols-3 md:auto-rows-[235px]">
        {images.map((item, index) => (
          <motion.figure
            key={item.label}
            className={`group relative overflow-hidden bg-slate-900 ${item.className}`}
            initial={{ opacity: 0, scale: 0.985 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.08, duration: 0.6 }}
            viewport={{ once: true }}
          >
            <img src={item.src} alt={item.alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-[1.04]" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071b2c]/90 via-[#071b2c]/10 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-6 sm:p-8">
              <div>
                <p className="font-display text-xl font-semibold text-white">{item.label}</p>
                <p className="mt-1 text-sm text-white/65">{item.detail}</p>
              </div>
              <span className="hidden text-xs font-bold tracking-[0.18em] text-white/55 sm:block">0{index + 1}</span>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </div>
  </section>
);

export default ExpertiseGallery;
