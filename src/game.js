// Estado y persistencia de "Oficina 500".
// Guardamos toda la sesión en localStorage: pantalla, misión actual, diálogo,
// XP, misiones completadas, insignias y sonido. Si cierran, se retoma.

export const STORAGE_KEY = 'oficina500.game.v1';

export function makeInitialState() {
  return {
    screen: 'home', // home | map | dialogue | minigame | reward
    xp: 0,
    completed: {}, // { [missionId]: true }
    currentMissionId: null,
    dialogueIndex: 0,
    badges: [],
    lastReward: null, // { id, xp, badge, firstTime }
    readArticles: {}, // { [numeroArticulo]: true }
    archiveReturn: 'map', // 'home' | 'map'
    comodines: 3, // consultas limitadas dentro de los desafíos
    soundOn: true,
  };
}

const SCREENS = new Set(['home', 'map', 'dialogue', 'minigame', 'reward', 'archive']);

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return makeInitialState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return makeInitialState();

    const state = { ...makeInitialState(), ...parsed };

    if (!SCREENS.has(state.screen)) state.screen = 'home';
    if (!state.completed || typeof state.completed !== 'object') state.completed = {};
    if (!state.readArticles || typeof state.readArticles !== 'object') {
      state.readArticles = {};
    }
    if (state.archiveReturn !== 'home' && state.archiveReturn !== 'map') {
      state.archiveReturn = 'map';
    }
    if (!Array.isArray(state.badges)) state.badges = [];
    if (typeof state.xp !== 'number' || state.xp < 0) state.xp = 0;
    if (typeof state.comodines !== 'number' || state.comodines < 0) {
      state.comodines = 3;
    }
    if (typeof state.dialogueIndex !== 'number' || state.dialogueIndex < 0) {
      state.dialogueIndex = 0;
    }
    if (state.screen !== 'home' && state.screen !== 'map' && !state.currentMissionId) {
      state.screen = 'map';
    }

    return state;
  } catch {
    return makeInitialState();
  }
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
  } catch {
    // nada
  }
}

export function reducer(state, action) {
  switch (action.type) {
    case 'GO_HOME':
      return { ...state, screen: 'home' };

    case 'GO_MAP':
      return { ...state, screen: 'map' };

    case 'START_MISSION':
      return {
        ...state,
        screen: 'dialogue',
        currentMissionId: action.id,
        dialogueIndex: 0,
      };

    case 'REPLAY_MISSION':
      return {
        ...state,
        screen: 'dialogue',
        dialogueIndex: 0,
      };

    case 'ADVANCE_DIALOGUE':
      return { ...state, dialogueIndex: state.dialogueIndex + 1 };

    case 'START_MINIGAME':
      return { ...state, screen: 'minigame' };

    case 'COMPLETE_MISSION': {
      const { id, xp, badge } = action;
      const firstTime = !state.completed[id];
      return {
        ...state,
        screen: 'reward',
        xp: state.xp + (firstTime ? xp : 0),
        comodines: firstTime ? state.comodines + 1 : state.comodines,
        completed: firstTime
          ? { ...state.completed, [id]: true }
          : state.completed,
        badges:
          firstTime && badge && !state.badges.includes(badge)
            ? [...state.badges, badge]
            : state.badges,
        lastReward: {
          id,
          xp: firstTime ? xp : 0,
          badge,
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

    case 'TOGGLE_READ': {
      const key = String(action.n);
      const readArticles = { ...state.readArticles };
      if (readArticles[key]) {
        delete readArticles[key];
      } else {
        readArticles[key] = true;
      }
      return { ...state, readArticles };
    }

    case 'USE_COMODIN':
      if (state.comodines <= 0) return state;
      return { ...state, comodines: state.comodines - 1 };

    case 'TOGGLE_SOUND':
      return { ...state, soundOn: !state.soundOn };

    case 'RESET':
      return { ...makeInitialState(), soundOn: state.soundOn };

    default:
      return state;
  }
}
