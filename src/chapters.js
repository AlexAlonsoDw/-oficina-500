import {
  MISSIONS as D500_MISSIONS,
  MISSION_RESOURCES as D500_RESOURCES,
} from './content.js';
import { ARTICLES as D500_ARTICLES, SECTIONS as D500_SECTIONS } from './articles.js';
import {
  TOCAF_MISSIONS,
  TOCAF_RESOURCES,
  TOCAF_SECTIONS,
} from './tocaf.js';
import { TOCAF_ARTICLES } from './tocafArticles.js';

export const CHAPTERS = [
  {
    id: 'decreto500',
    title: 'Decreto 500/991',
    short: 'Decreto 500',
    subtitle: 'Procedimiento administrativo',
    icon: '📜',
    accent: 'teal',
    archiveLabel: 'Arts. 1 a 135',
    missions: D500_MISSIONS,
    articles: D500_ARTICLES,
    sections: D500_SECTIONS,
    resources: D500_RESOURCES,
  },
  {
    id: 'tocaf',
    title: 'TOCAF',
    short: 'TOCAF',
    subtitle: 'Contabilidad y Administración Financiera',
    icon: '💰',
    accent: 'amber',
    archiveLabel: 'Arts. 1 a 79 y 93 a 148',
    missions: TOCAF_MISSIONS,
    articles: TOCAF_ARTICLES,
    sections: TOCAF_SECTIONS,
    resources: TOCAF_RESOURCES,
  },
];

export function getChapter(id) {
  return CHAPTERS.find((chapter) => chapter.id === id) || null;
}

export function chapterProgress(progress, chapterId) {
  return (
    (progress && progress[chapterId]) || {
      xp: 0,
      completed: {},
      readArticles: {},
      comodines: 3,
    }
  );
}
