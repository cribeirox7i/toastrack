/**
 * URL da bandeira a partir do nome do país em português.
 *
 * A coluna `pais_img` da aba `list_pais` está vazia (o seed do Supabase tinha as URLs, mas não
 * chegaram na planilha do Carlos) - então a bandeira é resolvida aqui, de um mapa estático com
 * todos os países ISO 3166-1 em português. Escócia/Inglaterra/País de Gales usam os códigos
 * regionais do flagcdn (`gb-sct` etc.). Se algum país novo for cadastrado sem estar no mapa, cai
 * em "" e a UI mostra um retângulo neutro.
 */

const NOME_PARA_CODIGO: Record<string, string> = {
  // A
  afeganistao: "af",
  albania: "al",
  alemanha: "de",
  andorra: "ad",
  angola: "ao",
  "antigua e barbuda": "ag",
  "arabia saudita": "sa",
  arabia: "sa",
  argelia: "dz",
  argentina: "ar",
  armenia: "am",
  australia: "au",
  austria: "at",
  azerbaijao: "az",
  // B
  bahamas: "bs",
  bahrein: "bh",
  bangladesh: "bd",
  barbados: "bb",
  belgica: "be",
  belize: "bz",
  benin: "bj",
  bielorrussia: "by",
  bolivia: "bo",
  "bosnia e herzegovina": "ba",
  botsuana: "bw",
  botswana: "bw",
  brasil: "br",
  brunei: "bn",
  bulgaria: "bg",
  "burkina faso": "bf",
  burundi: "bi",
  butao: "bt",
  // C
  "cabo verde": "cv",
  camboja: "kh",
  camaroes: "cm",
  canada: "ca",
  catar: "qa",
  qatar: "qa",
  cazaquistao: "kz",
  chade: "td",
  chile: "cl",
  china: "cn",
  chipre: "cy",
  colombia: "co",
  comores: "km",
  "coreia do norte": "kp",
  "coreia do sul": "kr",
  "costa do marfim": "ci",
  "costa rica": "cr",
  croacia: "hr",
  cuba: "cu",
  // D
  dinamarca: "dk",
  djibuti: "dj",
  dominica: "dm",
  // E
  egito: "eg",
  "el salvador": "sv",
  "emirados arabes unidos": "ae",
  "emirados arabes": "ae",
  emirados: "ae",
  equador: "ec",
  eritreia: "er",
  escocia: "gb-sct",
  eslovaquia: "sk",
  eslovenia: "si",
  espanha: "es",
  "estados unidos": "us",
  eua: "us",
  estonia: "ee",
  etiopia: "et",
  // F
  fiji: "fj",
  filipinas: "ph",
  finlandia: "fi",
  franca: "fr",
  // G
  gabao: "ga",
  gales: "gb-wls",
  gambia: "gm",
  gana: "gh",
  georgia: "ge",
  granada: "gd",
  grecia: "gr",
  guatemala: "gt",
  guiana: "gy",
  "guine equatorial": "gq",
  "guine-bissau": "gw",
  "guine bissau": "gw",
  guine: "gn",
  // H
  haiti: "ht",
  holanda: "nl",
  honduras: "hn",
  hungria: "hu",
  // I
  india: "in",
  indonesia: "id",
  inglaterra: "gb-eng",
  ira: "ir",
  irao: "ir",
  iraque: "iq",
  irlanda: "ie",
  islandia: "is",
  israel: "il",
  italia: "it",
  // J
  jamaica: "jm",
  japao: "jp",
  jordania: "jo",
  // K
  kuwait: "kw",
  // L
  laos: "la",
  lesoto: "ls",
  letonia: "lv",
  libano: "lb",
  liberia: "lr",
  libia: "ly",
  liechtenstein: "li",
  lituania: "lt",
  luxemburgo: "lu",
  // M
  madagascar: "mg",
  malasia: "my",
  malawi: "mw",
  maldivas: "mv",
  mali: "ml",
  malta: "mt",
  marrocos: "ma",
  mauritania: "mr",
  mauricio: "mu",
  mexico: "mx",
  micronesia: "fm",
  mocambique: "mz",
  moldavia: "md",
  moldova: "md",
  monaco: "mc",
  mongolia: "mn",
  montenegro: "me",
  myanmar: "mm",
  birmania: "mm",
  // N
  namibia: "na",
  nauru: "nr",
  nepal: "np",
  nicaragua: "ni",
  niger: "ne",
  nigeria: "ng",
  noruega: "no",
  "nova zelandia": "nz",
  // O
  oma: "om",
  // P
  "pais de gales": "gb-wls",
  "paises baixos": "nl",
  palau: "pw",
  panama: "pa",
  "papua-nova guine": "pg",
  "papua nova guine": "pg",
  paraguai: "py",
  paquistao: "pk",
  peru: "pe",
  polonia: "pl",
  portugal: "pt",
  // Q
  quirguistao: "kg",
  quiribati: "ki",
  quenia: "ke",
  // R
  "reino unido": "gb",
  "republica centro-africana": "cf",
  "republica centro africana": "cf",
  "republica democratica do congo": "cd",
  "republica do congo": "cg",
  "republica dominicana": "do",
  "republica tcheca": "cz",
  romenia: "ro",
  ruanda: "rw",
  russia: "ru",
  // S
  "san marino": "sm",
  "santa lucia": "lc",
  "sao cristovao e nevis": "kn",
  "sao tome e principe": "st",
  "sao vicente e granadinas": "vc",
  samoa: "ws",
  seicheles: "sc",
  senegal: "sn",
  "serra leoa": "sl",
  servia: "rs",
  singapura: "sg",
  siria: "sy",
  somalia: "so",
  "sri lanka": "lk",
  sudao: "sd",
  "sudao do sul": "ss",
  suecia: "se",
  suica: "ch",
  suriname: "sr",
  // T
  tailandia: "th",
  taiwan: "tw",
  tajiquistao: "tj",
  tanzania: "tz",
  tchequia: "cz",
  togo: "tg",
  "timor-leste": "tl",
  "timor leste": "tl",
  tonga: "to",
  "trinidad e tobago": "tt",
  tunisia: "tn",
  turcomenistao: "tm",
  turquia: "tr",
  tuvalu: "tv",
  // U
  ucrania: "ua",
  uganda: "ug",
  uruguai: "uy",
  uzbequistao: "uz",
  // V
  vanuatu: "vu",
  venezuela: "ve",
  vietna: "vn",
  vietname: "vn",
  // Y
  iemen: "ye",
  // Z
  "africa do sul": "za",
  zambia: "zm",
  zimbabue: "zw",
  // Ilhas
  "ilhas marshall": "mh",
  "ilhas salomao": "sb",
};

function normalizar(nome: string): string {
  return (nome ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** URL SVG da bandeira, ou "" se o país não estiver no mapa. */
export function flagUrl(paisNome: string): string {
  const codigo = NOME_PARA_CODIGO[normalizar(paisNome)];
  return codigo ? `https://flagcdn.com/${codigo}.svg` : "";
}
