export type FieldType = "text" | "email" | "tel" | "date" | "textarea" | "radio" | "checkboxes";

export interface FieldOption {
  value: string;
  label: string;
  group?: string;
}

export interface FormField {
  id: string;
  label: string;
  type: FieldType;
  placeholder?: string;
  required?: boolean;
  fullWidth?: boolean;
  options?: FieldOption[];
  helper?: string;
}

export interface FormSection {
  title: string;
  description?: string;
  fields: FormField[];
}

export interface PdfTextPlacement {
  field: string;
  page: number;
  x: number;
  y: number;
  prefix?: string;
  size?: number;
  maxWidth?: number;
  maxLines?: number;
  lineHeight?: number;
  align?: "left" | "center";
  datePart?: "day" | "month" | "year";
}

export interface PdfMarkPlacement {
  field: string;
  option: string;
  page: number;
  x: number;
  y: number;
  size?: number;
}

export interface PdfErasePlacement {
  field?: string;
  page: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface FormTemplate {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  audience: string;
  pages: number;
  pdfPath: string;
  previewPath: string;
  fileName: string;
  accent: string;
  sections: FormSection[];
  erasePlacements?: PdfErasePlacement[];
  textPlacements: PdfTextPlacement[];
  markPlacements: PdfMarkPlacement[];
}

type Pair = [value: string, label: string];

const option = ([value, label]: Pair, group?: string): FieldOption => ({ value, label, group });

const a4 = (field: string, xPx: number, yPx: number, widthPx: number, extra: Partial<PdfTextPlacement> = {}): PdfTextPlacement => ({
  field,
  page: 0,
  x: xPx * (595.5 / 1158),
  y: (1638 - yPx) * (842.25 / 1638),
  size: 7.4,
  maxWidth: widthPx * (595.5 / 1158),
  ...extra,
});

const scan = (field: string, xPx: number, yPx: number, widthPx: number, extra: Partial<PdfTextPlacement> = {}): PdfTextPlacement => ({
  field,
  page: 0,
  x: xPx * (578.16 / 1125),
  y: (1603 - yPx) * (824.4 / 1603),
  size: 7.2,
  maxWidth: widthPx * (578.16 / 1125),
  ...extra,
});

const a4Mark = (field: string, optionValue: string, xPx: number, yPx: number): PdfMarkPlacement => ({
  field,
  option: optionValue,
  page: 0,
  x: xPx * (595.5 / 1158),
  y: (1638 - yPx) * (842.25 / 1638),
  size: 9,
});

const a4Erase = (field: string, xPx: number, yPx: number, widthPx: number, heightPx: number): PdfErasePlacement => ({
  field,
  page: 0,
  x: xPx * (595.5 / 1158),
  y: (1638 - (yPx + heightPx)) * (842.25 / 1638),
  width: widthPx * (595.5 / 1158),
  height: heightPx * (842.25 / 1638),
});

const scanMarks = (field: string, entries: Pair[], xPx: number, startYPx: number, stepPx: number): PdfMarkPlacement[] =>
  entries.map(([value], index) => ({
    field,
    option: value,
    page: 0,
    x: xPx * (578.16 / 1125),
    y: (1603 - (startYPx + index * stepPx)) * (824.4 / 1603),
    size: 7.2,
  }));

const equineSections = (mormo = false): FormSection[] => [
  {
    title: "Identificação do exame",
    fields: [
      { id: "numeroSequencialExame", label: "Nº sequencial do exame", type: "text", required: true, fullWidth: true },
    ],
  },
  {
    title: "Dados do proprietário",
    fields: [
      { id: "proprietario", label: "Proprietário", type: "text", required: true },
      ...(mormo ? [{ id: "cpf", label: "CPF", type: "text" as const, required: true }] : []),
      { id: "telefoneProprietario", label: "Telefone", type: "tel", required: true },
      { id: "enderecoProprietario", label: "Endereço completo", type: "text", required: true, fullWidth: true },
      ...(mormo ? [{ id: "cidadeUfProprietario", label: "Cidade/UF", type: "text" as const }] : []),
    ],
  },
  {
    title: "Propriedade",
    fields: [
      { id: "propriedade", label: "Nome da propriedade", type: "text", required: true },
      ...(mormo ? [
        { id: "cadastroRural", label: "Cadastro rural", type: "text" as const },
        { id: "coordenadas", label: "Coordenadas", type: "text" as const },
      ] : []),
      { id: "municipioUf", label: "Município/UF", type: "text", required: true },
      { id: "codigoPropriedade", label: "Código da propriedade", type: "text" },
      { id: "numeroEquideos", label: "Nº de equídeos na propriedade", type: "text" },
    ],
  },
  {
    title: "Médico-veterinário requisitante",
    fields: [
      { id: "veterinario", label: "Nome do médico-veterinário", type: "text", required: true },
      { id: "crmvUf", label: "CRMV/UF", type: "text", required: true },
      ...(mormo ? [
        { id: "cpfVeterinario", label: "CPF", type: "text" as const },
      ] : []),
      { id: "habilitacao", label: "Nº de habilitação", type: "text", required: true },
      { id: "telefoneVeterinario", label: "Telefone", type: "tel" },
      ...(mormo ? [{ id: "emailVeterinario", label: "E-mail", type: "email" as const }] : []),
      { id: "enderecoVeterinario", label: "Endereço completo", type: "text", fullWidth: true },
      ...(mormo ? [{ id: "cidadeUfVeterinario", label: "Cidade/UF", type: "text" as const }] : []),
    ],
  },
  {
    title: "Identificação do animal",
    fields: [
      { id: "nomeAnimal", label: "Nome do animal", type: "text", required: true },
      { id: "registroMarca", label: "Registro/Marca", type: "text" },
      { id: "especie", label: "Espécie", type: "radio", required: true, options: [["equino", "Equino"], ["asinina", "Asinina"], ["muar", "Muar"]].map((item) => option(item as Pair)) },
      { id: "raca", label: "Raça", type: "text" },
      { id: "sexo", label: "Sexo", type: "radio", required: true, options: (mormo ? [["macho", "Macho"], ["femea", "Fêmea"], ["femea-gestante", "Fêmea gestante"]] : [["macho", "Macho"], ["femea", "Fêmea"]]).map((item) => option(item as Pair)) },
      { id: "idade", label: "Idade", type: "text" },
      ...(mormo ? [{ id: "finalidade", label: "Finalidade do exame", type: "radio" as const, required: true, options: [["transito-nacional", "Trânsito Nacional"], ["transito-internacional", "Trânsito Internacional"]].map((item) => option(item as Pair)) }] : []),
      { id: "pelagem", label: "Pelagem", type: "text", fullWidth: true },
      { id: "descricaoAnimal", label: "Descrição do animal", type: "textarea", fullWidth: true },
    ],
  },
  {
    title: "Responsabilidade do requisitante",
    fields: [
      { id: "localColeta", label: "Local da colheita", type: "text", required: true },
      { id: "dataColeta", label: "Data da coleta", type: "date", required: true },
    ],
  },
];

const equineText = (mormo = false): PdfTextPlacement[] => mormo ? [
  a4("numeroSequencialExame", 925, 140, 180, { size: 8.2 }),
  a4("proprietario", 54, 124, 790), a4("cpf", 54, 172, 510), a4("telefoneProprietario", 54, 219, 510),
  a4("enderecoProprietario", 54, 267, 790), a4("cidadeUfProprietario", 884, 267, 200),
  a4("propriedade", 54, 316, 535), a4("cadastroRural", 618, 316, 245), a4("coordenadas", 889, 316, 205),
  a4("veterinario", 54, 366, 535), a4("crmvUf", 618, 366, 245), a4("cpfVeterinario", 889, 366, 205),
  a4("habilitacao", 54, 414, 120), a4("emailVeterinario", 190, 414, 670), a4("telefoneVeterinario", 890, 414, 205),
  a4("enderecoVeterinario", 54, 462, 790), a4("cidadeUfVeterinario", 884, 462, 205),
  a4("nomeAnimal", 54, 528, 560), a4("registroMarca", 650, 528, 430), a4("raca", 650, 578, 430), a4("idade", 650, 628, 430),
  a4("propriedade", 54, 678, 560), a4("codigoPropriedade", 650, 678, 430), a4("municipioUf", 54, 728, 560), a4("numeroEquideos", 650, 728, 430),
  a4("pelagem", 64, 782, 270),
  a4("descricaoAnimal", 54, 1238, 1010, { size: 7.2, maxLines: 5, lineHeight: 9.2 }),
  a4("localColeta", 108, 1480, 430, { size: 7.7, prefix: "Local da colheita: " }),
  a4("dataColeta", 108, 1502, 430, { size: 7.7, prefix: "Data da colheita: " }),
  a4("veterinario", 116, 1524, 420, { align: "center", size: 7.7 }),
  a4("crmvUf", 116, 1545, 420, { align: "center", size: 7.7, prefix: "CRMV - " }),
  a4("habilitacao", 116, 1566, 420, { align: "center", size: 7.7, prefix: "Habilitação - " }),
] : [
  a4("numeroSequencialExame", 934, 112, 170, { size: 8.2 }),
  a4("proprietario", 40, 222, 480), a4("enderecoProprietario", 552, 222, 340), a4("telefoneProprietario", 928, 222, 150),
  a4("veterinario", 40, 276, 480), a4("habilitacao", 552, 276, 340), a4("telefoneVeterinario", 928, 276, 150),
  a4("enderecoVeterinario", 40, 331, 1020),
  a4("nomeAnimal", 40, 399, 280), a4("registroMarca", 345, 399, 250), a4("raca", 345, 454, 250), a4("idade", 345, 510, 250),
  a4("propriedade", 40, 565, 550), a4("numeroEquideos", 635, 565, 440), a4("municipioUf", 40, 619, 550), a4("codigoPropriedade", 635, 619, 440),
  a4("pelagem", 48, 688, 260),
  a4("descricaoAnimal", 40, 1152, 1020, { size: 7.2, maxLines: 6, lineHeight: 9.3 }),
  a4("localColeta", 108, 1420, 510, { size: 8.2, prefix: "Local da colheita: " }),
  a4("dataColeta", 108, 1445, 510, { size: 8.2, prefix: "Data da colheita: " }),
  a4("veterinario", 135, 1475, 470, { align: "center", size: 8.2 }),
  a4("crmvUf", 135, 1500, 470, { align: "center", size: 8.2, prefix: "CRMV - " }),
  a4("habilitacao", 135, 1525, 470, { align: "center", size: 8.2, prefix: "Habilitação - " }),
];

const equineErasures = (mormo = false): PdfErasePlacement[] => mormo
  ? [a4Erase("dataColeta", 115, 1470, 300, 38)]
  : [a4Erase("dataColeta", 225, 1418, 310, 31)];

const equineMarks = (mormo = false): PdfMarkPlacement[] => mormo ? [
  a4Mark("finalidade", "transito-nacional", 616, 207), a4Mark("finalidade", "transito-internacional", 738, 207),
  a4Mark("especie", "equino", 117, 561), a4Mark("especie", "asinina", 207, 561), a4Mark("especie", "muar", 306, 561),
  a4Mark("sexo", "macho", 124, 611), a4Mark("sexo", "femea", 216, 611), a4Mark("sexo", "femea-gestante", 309, 611),
] : [
  a4Mark("especie", "equino", 108, 455), a4Mark("especie", "asinina", 196, 455), a4Mark("especie", "muar", 287, 455),
  a4Mark("sexo", "macho", 113, 510), a4Mark("sexo", "femea", 199, 510),
];

const productionExamGroups: Array<{ group: string; pairs: Pair[]; x: number; y: number; step: number }> = [
  { group: "Análise de Água", x: 22, y: 578, step: 19, pairs: [["agua", "Água"]] },
  { group: "Análise do Leite", x: 22, y: 636, step: 19, pairs: [["brucelose-ring", "Brucelose (Ring Test)"], ["ccs", "Contagem de Células Somáticas (CCS)"], ["composicao", "Composição"], ["cbt", "Contagem Bacteriana Total (CBT)"], ["cultura-leite", "Cultura + antibiograma do leite"], ["atb", "Resíduos de Antibióticos (ATB)"]] },
  { group: "Anatomia Patológica", x: 22, y: 782, step: 19, pairs: [["biopsia", "Biópsia"], ["biopsia-coloracao", "Biópsia com coloração especial"], ["citologia", "Citologia"], ["citologia-vaginal", "Citologia vaginal"], ["necropsia", "Necropsia + histopatológico"], ["liquido-sinovial", "Líquido sinovial e cavitário"]] },
  { group: "Biologia Molecular", x: 22, y: 928, step: 19, pairs: [["dna-paternidade", "DNA Paternidade"], ["hypp", "HYPP"], ["mutacao-tobiana", "Pesquisa de Mutação Tobiana"], ["sexagem-aves", "Sexagem de Aves"]] },
  { group: "Bioquímica - Enzimas", x: 22, y: 1062, step: 19, pairs: [["acido-lactico", "Ácido Láctico - Lactato"], ["acido-urico", "Ácido Úrico"], ["amilase", "Amilase"], ["cpk", "Creatinofosfoquinase (CPK)"], ["fosfatase", "Fosfatase Alcalina"], ["ggt", "GGT"], ["lipase", "Lipase"], ["tgp", "TGP/ALT"], ["tgo", "TGO/AST"]] },
  { group: "Bioquímica - Substratos", x: 22, y: 1291, step: 19, pairs: [["albumina", "Albumina"], ["bilirrubinas-fracoes", "Bilirrubinas Frações"], ["bilirrubinas-totais", "Bilirrubinas Totais"], ["calcio", "Cálcio"], ["colesterol", "Colesterol Total"], ["cloretos", "Cloretos"], ["creatinina", "Creatinina"], ["ferro", "Ferro"], ["fosforo", "Fósforo"], ["frutosamida", "Frutosamida"]] },
  { group: "Bioquímica - Substratos", x: 297, y: 555, step: 19, pairs: [["glicose", "Glicose"], ["lipideos", "Lipídeos Totais"], ["potassio", "Potássio"], ["proteinas", "Proteínas Totais"], ["sodio", "Sódio"], ["triglicerideos", "Triglicerídeos"], ["ureia", "Uréia"]] },
  { group: "Coagulograma", x: 297, y: 718, step: 19, pairs: [["fibrinogenio", "Fibrinogênio"], ["rni", "Tempo de Atividade Protrombina (RNI)"], ["tpa", "Tempo de Tromboplastina Parcial"]] },
  { group: "Hematologia", x: 297, y: 809, step: 19, pairs: [["hemograma", "Hemograma Completo"], ["hematocrito", "Pesquisa de Hematozoário"], ["inclusao-viral", "Pesquisa de Inclusão Viral"]] },
  { group: "Hormônio", x: 297, y: 914, step: 19, pairs: [["acth", "ACTH"], ["cortisol", "Cortisol"], ["fenobarbital", "Dosagem de Fenobarbital"], ["estrogenos", "Estrógenos Totais"], ["gastrina", "Gastrina"], ["insulina", "Insulina"], ["lh", "LH"], ["progesterona", "Progesterona"], ["t3", "T3 Total"], ["t4", "T4 Total"], ["t4-livre", "T4 Livre"], ["dexametasona", "Teste de Supressão c/ Dexametasona"], ["testosterona", "Testosterona"], ["tsh", "TSH"]] },
  { group: "Imunologia", x: 297, y: 1239, step: 19, pairs: [["artrite-viral", "Artrite Viral Equina"], ["caev", "Artrite Encefalite Caprina (CAEV)"], ["babesiose", "Babesiose"], ["brucelose", "Brucelose"], ["diarreia-viral", "Diarreia Viral Bovina"], ["durina", "Durina"], ["eds", "EGG Drop Síndrome"], ["encefalomielite", "Encefalomielite Equina"], ["ehrlichiose", "Ehrlichiose/Anaplasma"], ["febre-oeste-nilo", "Febre do Oeste do Nilo"], ["gumboro", "Gumboro"], ["habronema", "Habronema"]] },
  { group: "Doenças infecciosas", x: 589, y: 555, step: 19, pairs: [["herpes", "Herpes Vírus"], ["influenza-equina", "Influenza Equina"], ["leucose", "Leucose Enzoótica Bovina"], ["leptospirose", "Leptospirose"], ["maedi-visna", "Maedi-Visna"], ["metrite", "Metrite Contagiosa Equina"], ["mycoplasma", "Mycoplasma"], ["raiva", "Raiva"], ["rinopneumonite-equina", "Rinopneumonite Infecciosa Equina"], ["rinopneumonite-bovina", "Rinopneumonite Infecciosa Bovina"], ["rodococcus", "Rodococcus Equi"], ["rotavirus", "Rotavírus"], ["sarcocystis", "Sarcocystis Neurona"], ["cushing", "Síndrome de Cushing"], ["toxoplasmose", "Toxoplasmose"]] },
  { group: "Micologia", x: 589, y: 877, step: 19, pairs: [["cultura-fungos", "Cultura para Fungos"], ["fungos-antifungigrama", "Cultura para Fungos + Antifungigrama"], ["exame-direto-fungos", "Exame direto para sarna e fungos"], ["exame-direto-gram", "Exame direto para sarna e fungos + GRAM"]] },
  { group: "Microbiologia", x: 589, y: 1028, step: 19, pairs: [["cultura", "Cultura"], ["cultura-antibiograma", "Cultura + Antibiograma"], ["coprocultura", "Coprocultura"], ["gram", "Gram - Bacterioscopia"], ["urocultura", "Urocultura"]] },
  { group: "Parasitologia", x: 589, y: 1135, step: 19, pairs: [["copro", "Coproparasitológico"], ["tripsina", "Pesquisa de Tripsina Fecal"], ["sangue-oculto", "Pesquisa de Sangue Oculto"]] },
  { group: "Teste Alérgico", x: 589, y: 1259, step: 19, pairs: [["teste-alergico", "Teste Alérgico"], ["teste-alergico-vacina", "Teste Alérgico + Vacina"]] },
  { group: "Toxicologia", x: 589, y: 1348, step: 19, pairs: [["cobre", "Cobre"], ["sodio-toxico", "Sódio"], ["organofosforados", "Inseticidas Organofosforados"], ["toxicologico", "Toxicológico Completo"], ["magnesio", "Magnésio"]] },
  { group: "Urinálise", x: 850, y: 581, step: 19, pairs: [["urina-eas", "Urina - Tipo 1 - EAS"], ["calculo-renal", "Cálculo Renal"], ["glicose-urina", "Pesquisa de Glicose na Urina"], ["rpcu", "Relação Proteína/Creatinina Urinária"]] },
  { group: "Vacina Autógena", x: 850, y: 710, step: 19, pairs: [["papiloma", "Papiloma Vírus (Verruga)"], ["vacina-outros", "Vacina autógena - Outros"]] },
];

const productionExamOptions = productionExamGroups.flatMap(({ group, pairs }) => pairs.map((item) => option(item, group)));
const productionExamMarks = productionExamGroups.flatMap(({ pairs, x, y, step }) => scanMarks("exames", pairs, x, y, step));

const petExamGroups: Array<{ group: string; pairs: Pair[]; x: number; y: number; step: number }> = [
  { group: "Anatomia Patológica", x: 16, y: 394, step: 17, pairs: [["biopsia", "Biópsia"], ["biopsia-coloracao", "Biópsia com coloração especial"], ["citologia", "Citologia"], ["citologia-vaginal", "Citologia vaginal"], ["necropsia", "Necropsia + histopatológico"], ["liquido-sinovial", "Líquido sinovial e cavitário"]] },
  { group: "Biologia Molecular", x: 16, y: 510, step: 17, pairs: [["dna-paternidade", "DNA Paternidade"], ["sexagem-aves", "Sexagem de aves"], ["bm-outros", "Biologia molecular - Outros"]] },
  { group: "Bioquímica", x: 16, y: 600, step: 13.5, pairs: [["albumina", "Albumina"], ["acido-urico", "Ácido Úrico"], ["amilase", "Amilase"], ["bilirrubinas-fracoes", "Bilirrubinas Frações"], ["bilirrubinas-totais", "Bilirrubinas Totais"], ["calcio", "Cálcio"], ["colesterol", "Colesterol Total"], ["cloretos", "Cloretos"], ["creatinina", "Creatinina"], ["cpk", "CPK/CK"], ["ferro", "Ferro"], ["fosfatase", "Fosfatase Alcalina"], ["fosforo", "Fósforo"], ["frutosamina", "Frutosamina"], ["ggt", "GGT"], ["glicose", "Glicose"], ["lipase", "Lipase"], ["lipideos", "Lipídeos Totais"], ["potassio", "Potássio"], ["proteinas", "Proteínas Totais"], ["sodio", "Sódio"], ["tgo", "TGO/AST"], ["tgp", "TGP/ALT"], ["triglicerideos", "Triglicerídeos"], ["ureia", "Uréia"]] },
  { group: "Coagulograma", x: 16, y: 968, step: 17, pairs: [["fibrinogenio", "Fibrinogênio"], ["rni", "Tempo de Atividade Protrombina (RNI)"], ["tpa", "Tempo de Tromboplastina Parcial"]] },
  { group: "Hematologia", x: 16, y: 1052, step: 17, pairs: [["hemograma", "Hemograma Completo"], ["hematozoario", "Pesquisa de Hematozoário"], ["inclusao-viral", "Pesquisa de Inclusão Viral"], ["compatibilidade", "Prova de Compatibilidade Sanguínea"]] },
  { group: "Hormônios", x: 297, y: 393, step: 17, pairs: [["acth", "ACTH"], ["cortisol", "Cortisol"], ["estrogeno", "Estrógeno Total"], ["insulina", "Insulina"], ["lh", "LH"], ["progesterona", "Progesterona"], ["relaxina", "Relaxina (diagnóstico de gestação)"], ["dexametasona", "Teste de supressão com dexametasona"], ["tsh", "TSH"], ["t3", "T3 Total"], ["t4", "T4 Total"], ["t4-livre", "T4 Livre"], ["t4-dialise", "T4 por diálise"], ["testosterona", "Testosterona"]] },
  { group: "Imunologia", x: 297, y: 670, step: 17, pairs: [["babesiose", "Babesiose"], ["brucelose", "Brucelose"], ["cinomose", "Cinomose"], ["ehrlichiose", "Ehrlichiose"], ["fiv-felv", "FIV/FELV"], ["leishmaniose", "Leishmaniose"], ["leptospirose", "Leptospirose"], ["mycoplasma", "Mycoplasma (hemobartonela)"], ["parvovirose", "Parvovirose"], ["pif", "Peritonite Infecciosa Felina (PIF)"], ["raiva", "Raiva"], ["toxoplasmose", "Toxoplasmose"]] },
  { group: "Micologia", x: 297, y: 1070, step: 17, pairs: [["cultura-fungos", "Cultura para fungos"], ["fungos-antifungigrama", "Cultura para fungos + antifungigrama"], ["exame-direto-fungos", "Exame direto para sarna e fungos + GRAM"]] },
  { group: "Microbiologia", x: 590, y: 393, step: 17, pairs: [["cultura", "Cultura"], ["cultura-antibiograma", "Cultura + antibiograma"], ["coprocultura", "Coprocultura"], ["gram", "Gram-bacterioscopia"], ["malassezia", "Pesquisa de Malassezia"]] },
  { group: "Parasitologia", x: 590, y: 493, step: 17, pairs: [["copro", "Coproparasitológico"], ["tripsina", "Pesquisa de Tripsina Fecal"], ["sangue-oculto", "Pesquisa de Sangue Oculto"]] },
  { group: "Teste Alérgico", x: 590, y: 584, step: 17, pairs: [["teste-alergico", "Teste Alérgico"], ["teste-alergico-vacina", "Teste Alérgico + Vacina"]] },
  { group: "Toxicologia", x: 590, y: 651, step: 17, pairs: [["toxicologico", "Toxicológico Completo"]] },
  { group: "Urinálise", x: 590, y: 689, step: 17, pairs: [["urina-eas", "Urina - Tipo 1 - EAS"], ["calculo-renal", "Cálculo Renal"], ["glicose-urina", "Pesquisa de Glicose na Urina"], ["rpcu", "Relação Proteína/Creatinina Urinária"]] },
  { group: "Vacina Autógena", x: 590, y: 805, step: 17, pairs: [["papiloma", "Papiloma Vírus (Verruga)"], ["vacina-outros", "Vacina autógena - Outros"]] },
];

const petExamOptions = petExamGroups.flatMap(({ group, pairs }) => pairs.map((item) => option(item, group)));
const petExamMarks = petExamGroups.flatMap(({ pairs, x, y, step }) => scanMarks("exames", pairs, x, y, step));

const requisitionSections = (pet: boolean): FormSection[] => [
  {
    title: "Identificação da requisição",
    fields: [
      { id: "data", label: "Data", type: "date", required: true },
      { id: "horarioEntrega", label: "Horário de entrega", type: "text", placeholder: "00:00" },
      { id: "os", label: "OS", type: "text" },
      { id: "imprimirLaudo", label: "Deseja a impressão do laudo?", type: "radio", options: [["sim", "Sim"], ["nao", "Não"]].map((item) => option(item as Pair)) },
    ],
  },
  ...(pet ? [{
    title: "Animal e responsável",
    fields: [
      { id: "nomeAnimal", label: "Nome do animal", type: "text" as const, required: true },
      { id: "proprietario", label: "Proprietário", type: "text" as const, required: true },
      { id: "especiePet", label: "Espécie", type: "radio" as const, required: true, options: [["canina", "Canina"], ["felina", "Felina"], ["silvestre", "Silvestre"], ["outros", "Outros"]].map((item) => option(item as Pair)) },
      { id: "raca", label: "Raça", type: "text" as const },
      { id: "sexo", label: "Sexo", type: "radio" as const, options: [["m", "Macho"], ["f", "Fêmea"]].map((item) => option(item as Pair)) },
      { id: "nascimentoIdade", label: "Data de nascimento/idade", type: "text" as const },
      { id: "convenioClinica", label: "Convênio/Clínica", type: "text" as const },
      { id: "dataColeta", label: "Data da coleta", type: "date" as const },
      { id: "veterinario", label: "Médico(a) veterinário(a)", type: "text" as const, required: true },
      { id: "entreguePor", label: "Entregue por", type: "text" as const },
      { id: "suspeitaClinica", label: "Suspeita clínica", type: "text" as const, fullWidth: true },
      { id: "materialEnviado", label: "Material enviado", type: "text" as const, fullWidth: true },
    ],
  }] : [{
    title: "Responsáveis e propriedade",
    fields: [
      { id: "proprietario", label: "Proprietário", type: "text" as const, required: true },
      { id: "entreguePor", label: "Entregue por", type: "text" as const },
      { id: "autorizadoRetirar", label: "Autorizado a retirar", type: "text" as const },
      { id: "convenioClinica", label: "Convênio/Clínica", type: "text" as const },
      { id: "veterinario", label: "Médico-veterinário", type: "text" as const, required: true },
      { id: "suspeitaClinica", label: "Suspeita clínica", type: "text" as const, fullWidth: true },
      { id: "dataColeta", label: "Data da coleta", type: "date" as const },
      { id: "materialEnviado", label: "Material", type: "text" as const, fullWidth: true },
    ],
  }, {
    title: "Animal e demais amostras",
    fields: [
      { id: "nomeAnimal", label: "1. Animal", type: "text" as const, required: true },
      { id: "especieProducao", label: "Espécie", type: "text" as const },
      { id: "raca", label: "Raça", type: "text" as const },
      { id: "sexo", label: "Sexo", type: "text" as const },
      { id: "idade", label: "Idade", type: "text" as const },
      ...Array.from({ length: 10 }, (_, index) => ({ id: `animal${index + 2}`, label: `${index + 2}. Outro animal/amostra`, type: "text" as const })),
    ],
  }]),
  {
    title: "Exames solicitados",
    description: "Selecione todos os exames. Cada escolha será marcada na posição correspondente do modelo original.",
    fields: [{ id: "exames", label: "Exames", type: "checkboxes", required: true, fullWidth: true, options: pet ? petExamOptions : productionExamOptions }],
  },
  {
    title: "Complementos",
    fields: [
      { id: "perfil", label: "Perfil", type: "text", fullWidth: true },
      { id: "outrosExames", label: "Outros exames", type: "textarea", fullWidth: true },
      ...(!pet ? [
        { id: "observacoes", label: "Observações", type: "textarea" as const, fullWidth: true },
        { id: "recomendacoes", label: "Recomendações", type: "textarea" as const, fullWidth: true },
      ] : []),
      { id: "assinaturaRequisitante", label: "Nome para assinatura e carimbo", type: "text", required: true, fullWidth: true },
    ],
  },
];

const productionText: PdfTextPlacement[] = [
  scan("data", 72, 154, 55, { align: "center", datePart: "day" }), scan("data", 145, 154, 70, { align: "center", datePart: "month" }), scan("data", 230, 154, 85, { align: "center", datePart: "year" }), scan("horarioEntrega", 175, 184, 140), scan("os", 54, 213, 260),
  scan("proprietario", 125, 257, 390), scan("entreguePor", 126, 289, 390), scan("autorizadoRetirar", 160, 322, 355),
  scan("convenioClinica", 165, 371, 350), scan("veterinario", 215, 403, 300), scan("suspeitaClinica", 150, 435, 365),
  scan("dataColeta", 142, 467, 80, { align: "center", datePart: "day" }), scan("dataColeta", 270, 467, 120, { align: "center", datePart: "month" }), scan("dataColeta", 425, 467, 90, { align: "center", datePart: "year" }), scan("materialEnviado", 95, 499, 420),
  scan("nomeAnimal", 644, 257, 425), scan("especieProducao", 640, 289, 215), scan("raca", 918, 289, 145),
  scan("sexo", 623, 321, 230), scan("idade", 912, 321, 150),
  ...Array.from({ length: 5 }, (_, index) => scan(`animal${index + 2}`, 603, 383 + index * 30, 215)),
  ...Array.from({ length: 5 }, (_, index) => scan(`animal${index + 7}`, 881, 383 + index * 30, 180)),
  scan("perfil", 878, 795, 185),
  scan("outrosExames", 862, 880, 205, { maxLines: 3, lineHeight: 9 }),
  scan("observacoes", 862, 1031, 205, { maxLines: 4, lineHeight: 9 }),
  scan("recomendacoes", 862, 1197, 205, { maxLines: 4, lineHeight: 9 }),
  scan("assinaturaRequisitante", 880, 1398, 180, { align: "center", size: 6.5 }),
];

const productionMarks: PdfMarkPlacement[] = [
  ...productionExamMarks,
  { field: "imprimirLaudo", option: "sim", page: 0, x: 473 * (578.16 / 1125), y: (1603 - 121) * (824.4 / 1603), size: 7 },
  { field: "imprimirLaudo", option: "nao", page: 0, x: 523 * (578.16 / 1125), y: (1603 - 121) * (824.4 / 1603), size: 7 },
];

const petText: PdfTextPlacement[] = [
  scan("data", 54, 140, 45, { align: "center", datePart: "day" }), scan("data", 111, 140, 55, { align: "center", datePart: "month" }), scan("data", 180, 140, 58, { align: "center", datePart: "year" }), scan("horarioEntrega", 119, 163, 115), scan("os", 42, 187, 195),
  scan("nomeAnimal", 112, 216, 225), scan("proprietario", 438, 216, 370),
  scan("raca", 63, 260, 250), scan("nascimentoIdade", 566, 260, 245),
  scan("convenioClinica", 115, 282, 330), scan("dataColeta", 547, 282, 260),
  scan("veterinario", 153, 305, 290), scan("entreguePor", 541, 305, 265),
  scan("suspeitaClinica", 111, 328, 335), scan("materialEnviado", 548, 328, 258),
  scan("perfil", 617, 848, 185), scan("outrosExames", 610, 914, 195, { maxLines: 3, lineHeight: 8.5 }),
  scan("assinaturaRequisitante", 613, 1078, 190, { align: "center", size: 6.5 }),
];

const petMarks: PdfMarkPlacement[] = [
  ...petExamMarks,
  { field: "imprimirLaudo", option: "sim", page: 0, x: 440 * (578.16 / 1125), y: (1603 - 106) * (824.4 / 1603), size: 7 },
  { field: "imprimirLaudo", option: "nao", page: 0, x: 489 * (578.16 / 1125), y: (1603 - 106) * (824.4 / 1603), size: 7 },
  { field: "especiePet", option: "canina", page: 0, x: 86 * (578.16 / 1125), y: (1603 - 238) * (824.4 / 1603), size: 7 },
  { field: "especiePet", option: "felina", page: 0, x: 159 * (578.16 / 1125), y: (1603 - 238) * (824.4 / 1603), size: 7 },
  { field: "especiePet", option: "silvestre", page: 0, x: 238 * (578.16 / 1125), y: (1603 - 238) * (824.4 / 1603), size: 7 },
  { field: "especiePet", option: "outros", page: 0, x: 333 * (578.16 / 1125), y: (1603 - 238) * (824.4 / 1603), size: 7 },
  { field: "sexo", option: "m", page: 0, x: 346 * (578.16 / 1125), y: (1603 - 260) * (824.4 / 1603), size: 7 },
  { field: "sexo", option: "f", page: 0, x: 411 * (578.16 / 1125), y: (1603 - 260) * (824.4 / 1603), size: 7 },
];

const bruc = (field: string, xPx: number, yPx: number, widthPx: number, extra: Partial<PdfTextPlacement> = {}): PdfTextPlacement => ({
  field,
  page: 0,
  x: xPx * (595.32 / 1075),
  y: (1521 - yPx) * (841.92 / 1521),
  size: 7.2,
  maxWidth: widthPx * (595.32 / 1075),
  ...extra,
});

const brucMark = (field: string, optionValue: string, xPx: number, yPx: number): PdfMarkPlacement => ({
  field,
  option: optionValue,
  page: 0,
  x: xPx * (595.32 / 1075),
  y: (1521 - (yPx + 4)) * (841.92 / 1521),
  size: 7.2,
});

const brucErase = (field: string, xPx: number, yPx: number, widthPx: number, heightPx: number): PdfErasePlacement => ({
  field,
  page: 0,
  x: xPx * (595.32 / 1075),
  y: (1521 - (yPx + heightPx)) * (841.92 / 1521),
  width: widthPx * (595.32 / 1075),
  height: heightPx * (841.92 / 1521),
});

const bruceloseSections: FormSection[] = [
  {
    title: "Identificação do exame",
    fields: [
      { id: "numeroSequencialExame", label: "QLD nº / nº sequencial do exame", type: "text", required: true, fullWidth: true },
    ],
  },
  {
    title: "Dados do requisitante",
    fields: [
      { id: "veterinario", label: "Nome completo do médico-veterinário", type: "text", required: true, fullWidth: true },
      { id: "crmvUf", label: "CRMV/UF", type: "text", required: true },
      { id: "habilitacao", label: "Documento de habilitação", type: "text", required: true },
      { id: "enderecoRequisitante", label: "Endereço completo", type: "text", required: true, fullWidth: true },
      { id: "complementoRequisitante", label: "Complemento", type: "text" },
      { id: "bairroRequisitante", label: "Bairro", type: "text" },
      { id: "municipioRequisitante", label: "Município", type: "text", required: true },
      { id: "ufRequisitante", label: "UF", type: "text", required: true },
      { id: "cepRequisitante", label: "CEP", type: "text" },
      { id: "telefoneRequisitante", label: "Telefone/celular", type: "tel", required: true },
      { id: "rgRequisitante", label: "RG/Órgão/UF", type: "text" },
      { id: "emailRequisitante", label: "E-mail", type: "email" },
      { id: "portador", label: "O requisitante é o portador?", type: "radio", required: true, options: [["sim", "Sim"], ["nao", "Não"]].map((item) => option(item as Pair)) },
    ],
  },
  {
    title: "Dados do portador",
    description: "Preencha somente quando o portador não for o requisitante.",
    fields: [
      { id: "nomePortador", label: "Nome completo", type: "text", fullWidth: true },
      { id: "enderecoPortador", label: "Endereço completo", type: "text", fullWidth: true },
      { id: "bairroPortador", label: "Bairro", type: "text" },
      { id: "municipioPortador", label: "Município", type: "text" },
      { id: "ufPortador", label: "UF", type: "text" },
      { id: "cepPortador", label: "CEP", type: "text" },
      { id: "telefonePortador", label: "Telefone/celular", type: "tel" },
      { id: "rgPortador", label: "RG/Órgão/UF", type: "text" },
      { id: "emailPortador", label: "E-mail", type: "email" },
      { id: "cpfPortador", label: "CPF", type: "text" },
    ],
  },
  {
    title: "Amostra e teste",
    fields: [
      { id: "dataColheita", label: "Data da colheita", type: "date", required: true },
      { id: "numeroAnimais", label: "Nº de animais coletados", type: "text", required: true },
      { id: "testes", label: "Teste a realizar", type: "checkboxes", required: true, options: [["2me", "2-Mercaptoetanol (2-ME)"], ["aat", "Antígeno Acidificado Tamponado (AAT)"], ["tal", "Teste do Anel em Leite (TAL)"]].map((item) => option(item as Pair, "Testes")) },
      { id: "motivos", label: "Motivo do teste", type: "checkboxes", required: true, options: [["transito", "Trânsito"], ["aglomeracao", "Aglomeração"], ["propriedade-livre", "Certificado de Propriedade Livre"], ["propriedade-monitorada", "Certificado de Propriedade Monitorada"], ["outros", "Outros"]].map((item) => option(item as Pair, "Motivos")) },
      { id: "motivoOutros", label: "Outros motivos - especificar", type: "text", fullWidth: true },
    ],
  },
  {
    title: "Origem dos animais",
    fields: [
      { id: "proprietario", label: "Proprietário", type: "text", required: true },
      { id: "propriedade", label: "Propriedade", type: "text", required: true },
      { id: "municipioOrigem", label: "Município", type: "text", required: true },
      { id: "localizacao", label: "Localização", type: "text" },
      { id: "especie", label: "Espécie", type: "text", required: true },
      { id: "raca", label: "Raça", type: "text" },
      { id: "sexo", label: "Sexo", type: "text" },
      { id: "idade", label: "Idade", type: "text" },
    ],
  },
  {
    title: "Histórico sanitário",
    fields: [
      { id: "animalVacinado", label: "Animal vacinado", type: "radio", options: [["sim", "Sim"], ["nao", "Não"], ["nao-sabe", "Não sabe"]].map((item) => option(item as Pair)) },
      { id: "dataVacinacao", label: "Data da vacinação", type: "date" },
      { id: "abortoPropriedade", label: "Aborto na propriedade", type: "radio", options: [["sim", "Sim"], ["nao", "Não"], ["nao-sabe", "Não sabe"]].map((item) => option(item as Pair)) },
      { id: "provasSorologicas", label: "Provas sorológicas anteriores", type: "radio", options: [["sim", "Sim"], ["nao", "Não"]].map((item) => option(item as Pair)) },
      { id: "quandoSorologia", label: "Quando", type: "date" },
      { id: "quaisSorologia", label: "Quais provas", type: "text" },
      { id: "resultadoSorologia", label: "Resultado da sorologia", type: "radio", options: [["reagente", "Reagente"], ["nao-reagente", "Não reagente"]].map((item) => option(item as Pair)) },
      { id: "historico", label: "Histórico", type: "textarea", fullWidth: true },
      { id: "descricaoAnimais", label: "Descrição dos animais", type: "textarea", fullWidth: true },
    ],
  },
  {
    title: "Responsabilidade e assinatura",
    description: "Nome, CRMV e habilitação serão organizados em três linhas na área de assinatura.",
    fields: [
      { id: "localAssinatura", label: "Local", type: "text", required: true },
      { id: "dataAssinatura", label: "Data", type: "date", required: true },
    ],
  },
];

const bruceloseText: PdfTextPlacement[] = [
  bruc("numeroSequencialExame", 934, 211, 64, { align: "center", size: 7 }),
  bruc("veterinario", 242, 355, 748), bruc("crmvUf", 158, 382, 335), bruc("habilitacao", 826, 382, 164),
  bruc("enderecoRequisitante", 238, 409, 752), bruc("complementoRequisitante", 220, 435, 360), bruc("bairroRequisitante", 675, 435, 315),
  bruc("municipioRequisitante", 195, 462, 370), bruc("ufRequisitante", 660, 462, 62), bruc("cepRequisitante", 842, 462, 148),
  bruc("telefoneRequisitante", 260, 488, 305), bruc("rgRequisitante", 765, 488, 225), bruc("emailRequisitante", 158, 515, 407),
  bruc("nomePortador", 195, 555, 795), bruc("enderecoPortador", 230, 582, 350), bruc("bairroPortador", 662, 582, 328),
  bruc("municipioPortador", 175, 608, 390), bruc("ufPortador", 650, 608, 65), bruc("cepPortador", 825, 608, 165),
  bruc("telefonePortador", 205, 635, 360), bruc("rgPortador", 710, 635, 280), bruc("emailPortador", 142, 660, 425), bruc("cpfPortador", 650, 660, 340),
  bruc("dataColheita", 262, 701, 90), bruc("numeroAnimais", 874, 701, 116), bruc("motivoOutros", 250, 807, 740),
  bruc("proprietario", 210, 854, 370), bruc("propriedade", 746, 854, 244), bruc("municipioOrigem", 195, 881, 370), bruc("localizacao", 735, 881, 255),
  bruc("especie", 170, 909, 155), bruc("raca", 405, 909, 175), bruc("sexo", 700, 909, 125), bruc("idade", 932, 909, 58),
  bruc("dataVacinacao", 723, 935, 72),
  bruc("quandoSorologia", 495, 982, 58), bruc("quaisSorologia", 630, 982, 360),
  bruc("historico", 78, 1060, 910, { maxLines: 4, lineHeight: 9.5 }),
  bruc("descricaoAnimais", 78, 1143, 910, { maxLines: 5, lineHeight: 9.5 }),
  bruc("localAssinatura", 112, 1271, 270), bruc("dataAssinatura", 403, 1271, 18, { align: "center", datePart: "day" }), bruc("dataAssinatura", 440, 1271, 18, { align: "center", datePart: "month" }), bruc("dataAssinatura", 478, 1271, 38, { align: "center", datePart: "year" }),
  bruc("veterinario", 610, 1262, 360, { align: "center", size: 7.8 }),
  bruc("crmvUf", 610, 1287, 360, { align: "center", size: 7.8, prefix: "CRMV - " }),
  bruc("habilitacao", 610, 1312, 360, { align: "center", size: 7.8, prefix: "Habilitação - " }),
];

const bruceloseMarks: PdfMarkPlacement[] = [
  brucMark("portador", "sim", 714, 514), brucMark("portador", "nao", 786, 514),
  brucMark("testes", "2me", 137, 742), brucMark("testes", "aat", 369, 742), brucMark("testes", "tal", 710, 742),
  brucMark("motivos", "transito", 92, 782), brucMark("motivos", "aglomeracao", 198, 782), brucMark("motivos", "propriedade-livre", 342, 782), brucMark("motivos", "propriedade-monitorada", 674, 782), brucMark("motivos", "outros", 92, 807),
  brucMark("animalVacinado", "sim", 260, 934), brucMark("animalVacinado", "nao", 340, 934), brucMark("animalVacinado", "nao-sabe", 431, 934),
  brucMark("abortoPropriedade", "sim", 319, 959), brucMark("abortoPropriedade", "nao", 394, 959), brucMark("abortoPropriedade", "nao-sabe", 475, 959),
  brucMark("provasSorologicas", "sim", 292, 983), brucMark("provasSorologicas", "nao", 368, 983),
  brucMark("resultadoSorologia", "reagente", 340, 1008), brucMark("resultadoSorologia", "nao-reagente", 476, 1008),
];

const bruceloseErasures: PdfErasePlacement[] = [
  brucErase("dataColheita", 258, 690, 96, 17),
  brucErase("dataVacinacao", 718, 926, 79, 16),
  brucErase("quandoSorologia", 490, 973, 65, 16),
];

const adapec = (field: string, page: number, xPx: number, yPx: number, widthPx: number, extra: Partial<PdfTextPlacement> = {}): PdfTextPlacement => ({
  field,
  page,
  x: xPx * (594.96 / 1075),
  y: (1522 - yPx) * (842.52 / 1522),
  size: 8.2,
  maxWidth: widthPx * (594.96 / 1075),
  ...extra,
});

const adapecMark = (field: string, optionValue: string, xPx: number, yPx: number): PdfMarkPlacement => ({
  field,
  option: optionValue,
  page: 0,
  x: xPx * (594.96 / 1075),
  y: (1522 - yPx) * (842.52 / 1522),
  size: 8,
});

const adapecSections: FormSection[] = [
  {
    title: "Identificação do proprietário",
    fields: [
      { id: "proprietario", label: "Nome", type: "text", required: true },
      { id: "cpfProprietario", label: "CPF", type: "text", required: true },
      { id: "enderecoResidencia", label: "Endereço de residência", type: "text", required: true, fullWidth: true },
    ],
  },
  {
    title: "Propriedade e animais",
    fields: [
      { id: "propriedade", label: "Nome da propriedade", type: "text", required: true },
      { id: "municipioTo", label: "Município - TO", type: "text", required: true },
      { id: "resenhasAie", label: "Resenhas de AIE", type: "textarea", fullWidth: true },
      { id: "resenhasMormo", label: "Resenhas de Mormo", type: "textarea", fullWidth: true },
      { id: "examesAutorizados", label: "Exames autorizados", type: "checkboxes", required: true, options: [["aie", "AIE"], ["mormo", "Mormo"]].map((item) => option(item as Pair, "Diagnóstico")) },
    ],
  },
  {
    title: "Declaração e responsáveis",
    fields: [
      { id: "localData", label: "Local e data", type: "text", required: true, fullWidth: true, placeholder: "Cidade/UF, dd/mm/aaaa" },
      { id: "assinaturaProprietario", label: "Nome do proprietário para assinatura", type: "text", required: true, fullWidth: true },
      { id: "veterinario", label: "Nome do médico-veterinário responsável", type: "text", required: true, fullWidth: true },
      { id: "crmvUf", label: "CRMV/UF", type: "text", required: true },
      { id: "habilitacao", label: "Nº de habilitação", type: "text", required: true },
    ],
  },
  {
    title: "Testemunhas",
    fields: [
      { id: "testemunha1Nome", label: "1ª testemunha - nome", type: "text" },
      { id: "testemunha1Cpf", label: "1ª testemunha - CPF", type: "text" },
      { id: "testemunha1Assinatura", label: "1ª testemunha - nome para assinatura", type: "text", fullWidth: true },
      { id: "testemunha2Nome", label: "2ª testemunha - nome", type: "text" },
      { id: "testemunha2Cpf", label: "2ª testemunha - CPF", type: "text" },
      { id: "testemunha2Assinatura", label: "2ª testemunha - nome para assinatura", type: "text", fullWidth: true },
    ],
  },
];

const adapecText: PdfTextPlacement[] = [
  adapec("proprietario", 0, 155, 326, 245, { align: "center" }), adapec("cpfProprietario", 0, 430, 326, 245, { align: "center" }), adapec("enderecoResidencia", 0, 700, 326, 250, { align: "center", size: 7.4 }),
  adapec("propriedade", 0, 160, 430, 520, { align: "center" }), adapec("municipioTo", 0, 706, 430, 245, { align: "center" }),
  adapec("resenhasAie", 0, 342, 486, 610, { maxLines: 2, lineHeight: 14 }), adapec("resenhasMormo", 0, 354, 545, 598, { maxLines: 2, lineHeight: 14 }),
  adapec("localData", 0, 280, 1122, 670),
  adapec("assinaturaProprietario", 0, 346, 1196, 430, { align: "center" }),
  adapec("veterinario", 0, 350, 1240, 430, { align: "center", size: 7.8 }),
  adapec("crmvUf", 0, 350, 1260, 430, { align: "center", size: 7.8, prefix: "CRMV - " }),
  adapec("habilitacao", 0, 350, 1280, 430, { align: "center", size: 7.8, prefix: "Habilitação - " }),
  adapec("testemunha1Nome", 0, 376, 1391, 300), adapec("testemunha1Cpf", 0, 740, 1391, 210), adapec("testemunha1Assinatura", 0, 270, 1423, 220, { align: "center" }),
  adapec("testemunha2Nome", 1, 377, 201, 300), adapec("testemunha2Cpf", 1, 740, 201, 210), adapec("testemunha2Assinatura", 1, 268, 230, 220, { align: "center" }),
];

const adapecMarks: PdfMarkPlacement[] = [
  adapecMark("examesAutorizados", "aie", 496, 739), adapecMark("examesAutorizados", "mormo", 574, 739),
];

export const formTemplates: FormTemplate[] = [
  {
    id: "aie-idga",
    title: "Requisição de Anemia Infecciosa Equina por IDGA",
    shortTitle: "AIE - IDGA",
    description: "Preencha a requisição oficial de AIE pelo método IDGA e baixe o PDF pronto para assinatura.",
    audience: "Equinos",
    pages: 1,
    pdfPath: "/formularios/aie-idga.pdf",
    previewPath: "/formularios/previews/aie-idga.png",
    fileName: "requisicao-aie-idga-preenchida.pdf",
    accent: "blue",
    sections: equineSections(false),
    erasePlacements: equineErasures(false),
    textPlacements: equineText(false),
    markPlacements: equineMarks(false),
  },
  {
    id: "aie-elisa",
    title: "Requisição de Anemia Infecciosa Equina por ELISA",
    shortTitle: "AIE - ELISA",
    description: "Preencha a requisição oficial de AIE pelo método ELISA e baixe o PDF pronto para assinatura.",
    audience: "Equinos",
    pages: 1,
    pdfPath: "/formularios/aie-elisa.pdf",
    previewPath: "/formularios/previews/aie-elisa.png",
    fileName: "requisicao-aie-elisa-preenchida.pdf",
    accent: "blue",
    sections: equineSections(false),
    erasePlacements: equineErasures(false),
    textPlacements: equineText(false),
    markPlacements: equineMarks(false),
  },
  {
    id: "mormo-elisa",
    title: "Requisição de Diagnóstico de Mormo por ELISA",
    shortTitle: "Mormo - ELISA",
    description: "Preencha a requisição oficial de Mormo e preserve o formato exigido no PDF final.",
    audience: "Equinos",
    pages: 1,
    pdfPath: "/formularios/mormo-elisa.pdf",
    previewPath: "/formularios/previews/mormo-elisa.png",
    fileName: "requisicao-mormo-elisa-preenchida.pdf",
    accent: "blue",
    sections: equineSections(true),
    erasePlacements: equineErasures(true),
    textPlacements: equineText(true),
    markPlacements: equineMarks(true),
  },
  {
    id: "requisicao-producao",
    title: "Requisição de Exames - Produção",
    shortTitle: "Requisição Produção",
    description: "Informe animais, amostras e exames de produção. O verso laboratorial permanece intacto.",
    audience: "Animais de produção",
    pages: 2,
    pdfPath: "/formularios/requisicao-producao.pdf",
    previewPath: "/formularios/previews/requisicao-producao.png",
    fileName: "requisicao-producao-preenchida.pdf",
    accent: "coral",
    sections: requisitionSections(false),
    textPlacements: productionText,
    markPlacements: productionMarks,
  },
  {
    id: "requisicao-pet",
    title: "Requisição de Exames - PET",
    shortTitle: "Requisição PET",
    description: "Preencha os dados clínicos e selecione os exames do paciente. O verso laboratorial permanece intacto.",
    audience: "Cães, gatos e silvestres",
    pages: 2,
    pdfPath: "/formularios/requisicao-pet.pdf",
    previewPath: "/formularios/previews/requisicao-pet.png",
    fileName: "requisicao-pet-preenchida.pdf",
    accent: "coral",
    sections: requisitionSections(true),
    textPlacements: petText,
    markPlacements: petMarks,
  },
  {
    id: "requisicao-brucelose",
    title: "Formulário de Encaminhamento de Amostras para Diagnóstico de Brucelose",
    shortTitle: "Requisição Brucelose",
    description: "Preencha os dados do requisitante, da amostra e dos animais para gerar a requisição oficial de Brucelose.",
    audience: "Animais de produção",
    pages: 1,
    pdfPath: "/formularios/requisicao-brucelose.pdf",
    previewPath: "/formularios/previews/requisicao-brucelose.png",
    fileName: "requisicao-brucelose-preenchida.pdf",
    accent: "coral",
    sections: bruceloseSections,
    erasePlacements: bruceloseErasures,
    textPlacements: bruceloseText,
    markPlacements: bruceloseMarks,
  },
  {
    id: "termo-adapec",
    title: "Termo de Autorização e Compromisso para Exame de AIE e Mormo",
    shortTitle: "Termo ADAPEC",
    description: "Preencha o termo oficial da ADAPEC para autorização dos exames de AIE e Mormo.",
    audience: "Equinos",
    pages: 2,
    pdfPath: "/formularios/termo-adapec.pdf",
    previewPath: "/formularios/previews/termo-adapec.png",
    fileName: "termo-adapec-preenchido.pdf",
    accent: "blue",
    sections: adapecSections,
    textPlacements: adapecText,
    markPlacements: adapecMarks,
  },
];

export const getFormTemplate = (id?: string) => formTemplates.find((template) => template.id === id);
