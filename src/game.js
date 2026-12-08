// Estado y persistencia multi-capítulo de "Oficina 500".
// Cada capítulo guarda su propio XP, misiones completadas, artículos leídos y comodines.

export const STORAGE_KEY = 'oficina500.game.v2';
const OLD_KEY = 'oficina500.game.v1';
const CHAPTER_IDS = ['decreto500', 'tocaf'];
const SCREENS = new Set(['home', 'map', 'dialogue', 'lesson', 'minigame', 'reward', 'archive']);

export function makeChapterProgress() {
  return {
    xp: 0,
    completed: {},
    readArticles: {},
    comodines: 3,
  };
}

export function makeInitialState() {
  return {
    screen: 'home', // home = menú de capítulos
    chapterId: null,
    progress: {
      decreto500: makeChapterProgress(),
      tocaf: makeChapterProgress(),
    },
    currentMissionId: null,
    dialogueIndex: 0,
    lastReward: null,
    archiveReturn: 'map',
    soundOn: true,
  };
}

function sanitizeProgress(raw) {
  const base = makeChapterProgress();
  if (!raw || typeof raw !== 'object') return base;
  return {
    xp: typeof raw.xp === 'number' && raw.xp >= 0 ? raw.xp : 0,
    completed:
      raw.completed && typeof raw.completed === 'object' ? raw.completed : {},
    readArticles:
      raw.readArticles && typeof raw.readArticles === 'object'
        ? raw.readArticles
        : {},
    comodines:
      typeof raw.comodines === 'number' && raw.comodines >= 0
        ? raw.comodines
        : 3,
  };
}

function migrateV1(old) {
  const base = makeInitialState();
  if (!old || typeof old !== 'object') return base;
  const decreto500 = sanitizeProgress({
    xp: old.xp,
    completed: old.completed,
    readArticles: old.readArticles,
    comodines: old.comodines,
  });
  const screen = old.screen === 'home' ? 'home' : 'map';
  return {
    ...base,
    screen,
    chapterId: screen === 'home' ? null : 'decreto500',
    progress: { ...base.progress, decreto500 },
    soundOn: old.soundOn !== false,
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const state = { ...makeInitialState(), ...parsed };

        if (!SCREENS.has(state.screen)) state.screen = 'home';
        if (!state.progress || typeof state.progress !== 'object') {
          state.progress = {};
        }
        for (const id of CHAPTER_IDS) {
          state.progress[id] = sanitizeProgress(state.progress[id]);
        }
        if (state.chapterId && !CHAPTER_IDS.includes(state.chapterId)) {
          state.chapterId = null;
        }
        if (state.screen === 'home') {
          state.chapterId = null;
          state.currentMissionId = null;
        } else if (!state.chapterId) {
          state.screen = 'home';
        }
        if (state.screen === 'map' || state.screen === 'home') {
          state.currentMissionId = null;
        }
        if (state.archiveReturn !== 'home' && state.archiveReturn !== 'map') {
          state.archiveReturn = 'map';
        }
        if (typeof state.dialogueIndex !== 'number' || state.dialogueIndex < 0) {
          state.dialogueIndex = 0;
        }
        if (!state.lastReward || typeof state.lastReward !== 'object') {
          state.lastReward = null;
        }
        state.soundOn = state.soundOn !== false;
        return state;
      }
    }

    const oldRaw = localStorage.getItem(OLD_KEY);
    if (oldRaw) {
      const migrated = migrateV1(JSON.parse(oldRaw));
      saveState(migrated);
      return migrated;
    }
  } catch {
    // Estado ilegible: arrancamos limpio.
  }
  return makeInitialState();
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Sin persistencia disponible: se sigue jugando en memoria.
  }
}

export function clearState() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(OLD_KEY);
  } catch {
    // nada
  }
}

function updateChapter(state, updater) {
  if (!state.chapterId) return state;
  const current = state.progress[state.chapterId] || makeChapterProgress();
  return {
    ...state,
    progress: {
      ...state.progress,
      [state.chapterId]: updater(current),
    },
  };
}

export function reducer(state, action) {
  switch (action.type) {
    case 'GO_HOME':
      return {
        ...state,
        screen: 'home',
        chapterId: null,
        currentMissionId: null,
        dialogueIndex: 0,
        lastReward: null,
      };

    case 'OPEN_CHAPTER':
      return {
        ...state,
        screen: 'map',
        chapterId: action.chapterId,
        currentMissionId: null,
        dialogueIndex: 0,
        lastReward: null,
      };

    case 'GO_MAP':
      return { ...state, screen: 'map', currentMissionId: null };

    case 'START_MISSION':
      return {
        ...state,
        screen: 'dialogue',
        currentMissionId: action.id,
        dialogueIndex: 0,
        lastReward: null,
      };

    case 'REPLAY_MISSION':
      return { ...state, screen: 'dialogue', dialogueIndex: 0, lastReward: null };

    case 'ADVANCE_DIALOGUE':
      return { ...state, dialogueIndex: state.dialogueIndex + 1 };

    case 'START_LESSON':
      return { ...state, screen: 'lesson' };

    case 'START_MINIGAME':
      return { ...state, screen: 'minigame' };

    case 'COMPLETE_MISSION': {
      if (!state.chapterId) return state;
      const current = state.progress[state.chapterId] || makeChapterProgress();
      const firstTime = !current.completed[action.id];

      const next = updateChapter(state, (progress) => ({
        ...progress,
        xp: progress.xp + (firstTime ? action.xp : 0),
        comodines: firstTime ? progress.comodines + 1 : progress.comodines,
        completed: firstTime
          ? { ...progress.completed, [action.id]: true }
          : progress.completed,
      }));

      return {
        ...next,
        screen: 'reward',
        lastReward: {
          id: action.id,
          xp: firstTime ? action.xp : 0,
          badge: action.badge,
          firstTime,
        },
      };
    }

    case 'GO_ARCHIVE':
      return {
        ...state,
        screen: 'archive',
        archiveReturn: action.from === 'home' ? 'home' : 'map',
      };

    case 'CLOSE_ARCHIVE':
      return { ...state, screen: state.archiveReturn || 'map' };

    case 'TOGGLE_READ':
      return updateChapter(state, (progress) => {
        const key = String(action.n);
        const readArticles = { ...progress.readArticles };
        if (readArticles[key]) {
          delete readArticles[key];
        } else {
          readArticles[key] = true;
        }
        return { ...progress, readArticles };
      });

    case 'USE_COMODIN':
      return updateChapter(state, (progress) => {
        if (progress.comodines <= 0) return progress;
        return { ...progress, comodines: progress.comodines - 1 };
      });

    case 'TOGGLE_SOUND':
      return { ...state, soundOn: !state.soundOn };

    case 'RESET':
      return { ...makeInitialState(), soundOn: state.soundOn };

    default:
      return state;
  }
}
