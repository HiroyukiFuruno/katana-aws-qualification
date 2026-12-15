const words: Record<string, string> = {
  en: 'TCP candidate field',
  'zh-CN': 'TCP候选字段',
  'zh-TW': 'TCP候選欄位',
  ko: 'TCP 후보 필드',
  pt: 'Campo candidato TCP',
  fr: 'Champ candidat TCP',
  de: 'TCP-Kandidatenfeld',
  es: 'Campo candidato TCP',
  it: 'Campo candidato TCP',
};

export const localeText = (locale: string, index: number) => `${words[locale]} ${index}`;
