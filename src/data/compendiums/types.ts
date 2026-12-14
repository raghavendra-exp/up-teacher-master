export interface CompendiumTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface CompendiumSection {
  id: string;
  title: string;
  hindiTitle?: string;
  bullets?: string[];
  tables?: CompendiumTable[];
  examAlert?: string;
}

export interface CompendiumTrap {
  pair: string;
  distinction: string;
  trap: string;
}

export interface CompendiumMnemonic {
  topic: string;
  mnemonic: string;
  recall: string;
}

export interface MasterCompendium {
  id: string;
  subjectId: string;
  badge: string;
  title: string;
  hindiTitle: string;
  subtitle: string;
  sourceNote: string;
  sections: CompendiumSection[];
  mnemonics: CompendiumMnemonic[];
  confusingPairs: CompendiumTrap[];
  rapidChecklist: string[];
  mcqFilterSubject: string;
}
