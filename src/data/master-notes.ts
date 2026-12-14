import { POLITY_COMPENDIUM, HISTORY_COMPENDIUM } from './compendiums/polity-history';
import {
  GEOGRAPHY_COMPENDIUM,
  ECONOMY_COMPENDIUM,
  SCIENCE_ENV_COMPENDIUM,
} from './compendiums/geo-econ-sci';
import {
  ICT_PEDAGOGY_COMPENDIUM,
  GS_CA_COMPENDIUM,
  CA_TIMELINE_COMPENDIUM,
  UPGK_COMPENDIUM,
} from './compendiums/ict-gs-upgk';
import type { MasterCompendium } from './compendiums/types';

export const MASTER_COMPENDIUMS: MasterCompendium[] = [
  POLITY_COMPENDIUM,
  HISTORY_COMPENDIUM,
  GEOGRAPHY_COMPENDIUM,
  ECONOMY_COMPENDIUM,
  SCIENCE_ENV_COMPENDIUM,
  ICT_PEDAGOGY_COMPENDIUM,
  UPGK_COMPENDIUM,
  GS_CA_COMPENDIUM,
  CA_TIMELINE_COMPENDIUM,
];

export function getCompendiumById(id: string): MasterCompendium | undefined {
  return MASTER_COMPENDIUMS.find((c) => c.id === id);
}

export function getCompendiumsForSubject(subjectId: string): MasterCompendium[] {
  const norm = subjectId.toLowerCase();
  const map: Record<string, string[]> = {
    polity: ['indian-polity-constitution'],
    history: ['indian-history-movement'],
    geography: ['geography-demography-2026'],
    economics: ['indian-economy-2026'],
    science: ['science-environment-2026'],
    biology: ['science-environment-2026'],
    evs: ['science-environment-2026', 'geography-demography-2026'],
    'social-science': ['indian-polity-constitution', 'indian-history-movement', 'geography-demography-2026', 'indian-economy-2026'],
    ict: ['ict-teaching-aptitude-2026'],
    'teaching-skills': ['ict-teaching-aptitude-2026'],
    'child-development': ['ict-teaching-aptitude-2026'],
    pedagogy: ['ict-teaching-aptitude-2026'],
    'current-affairs': ['current-affairs-jun2025-dec2026', 'gs-current-affairs-strategy-2026'],
    'general-knowledge': ['up-special-gk-2026', 'indian-polity-constitution', 'indian-history-movement', 'geography-demography-2026', 'indian-economy-2026'],
  };
  const ids = map[norm];
  if (ids) {
    return MASTER_COMPENDIUMS.filter((c) => ids.includes(c.id));
  }
  return MASTER_COMPENDIUMS.filter((c) => c.subjectId.toLowerCase() === norm);
}
