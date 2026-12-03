import { useEffect, useReducer } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { MISSIONS, getMission } from './content.js';
import { reducer, loadState, saveState, clearState } from './game.js';
import { playTap, playWin } from './audio.js';
import Home from './screens/Home.jsx';
import MapScreen from './screens/MapScreen.jsx';
import ArchiveScreen from './screens/ArchiveScreen.jsx';
import DialogueScreen from './screens/DialogueScreen.jsx';
import MinigameScreen from './screens/MinigameScreen.jsx';
import RewardScreen from './screens/RewardScreen.jsx';

export default function App() {
  const [state, dispatch] = useReducer(reducer, undefined, loadState);

  // Persistimos toda la sesión en cada cambio.
  useEffect(() => {
    saveState(state);
  }, [state]);

  const currentMission = getMission(state.currentMissionId);
  const completedCount = Object.keys(state.completed).length;
  const readCount = Object.keys(state.readArticles || {}).length;

  function enterOffice() {
    playTap(state.soundOn);
    dispatch({ type: 'GO_MAP' });
  }

  function startMission(id) {
    playTap(state.soundOn);
    dispatch({ type: 'START_MISSION', id });
  }

  function advanceDialogue() {
    if (!currentMission) return;
    if (state.dialogueIndex >= currentMission.dialogue.length - 1) {
      dispatch({ type: 'START_MINIGAME' });
    } else {
      dispatch({ type: 'ADVANCE_DIALOGUE' });
    }
  }

  function skipDialogue() {
    dispatch({ type: 'START_MINIGAME' });
  }

  function completeMinigame(result) {
    if (!currentMission) return;
    const mistakes = (result && result.mistakes) || 0;
    const earned = Math.max(20, currentMission.reward.xp - mistakes * 5);

    playWin(state.soundOn);
    confetti({
      particleCount: 150,
      spread: 110,
      origin: { y: 0.6 },
      disableForReducedMotion: true,
      colors: ['#22c55e', '#fbbf24', '#2563eb', '#ec4899'],
    });

    dispatch({
      type: 'COMPLETE_MISSION',
      id: currentMission.id,
      xp: earned,
      badge: currentMission.reward.badge,
    });
  }

  function goMap() {
    dispatch({ type: 'GO_MAP' });
  }

  function goHome() {
    dispatch({ type: 'GO_HOME' });
  }

  function goArchive(from) {
    playTap(state.soundOn);
    dispatch({ type: 'GO_ARCHIVE', from });
  }

  function closeArchive() {
    dispatch({ type: 'CLOSE_ARCHIVE' });
  }

  function toggleRead(n) {
    dispatch({ type: 'TOGGLE_READ', n });
  }

  function replay() {
    dispatch({ type: 'REPLAY_MISSION' });
  }

  function useComodin() {
    playTap(state.soundOn);
    dispatch({ type: 'USE_COMODIN' });
  }

  function toggleSound() {
    dispatch({ type: 'TOGGLE_SOUND' });
  }

  function resetAll() {
    clearState();
    dispatch({ type: 'RESET' });
  }

  let screenKey = state.screen;
  let content = null;

  if (state.screen === 'home') {
    content = (
      <Home
        state={state}
        total={MISSIONS.length}
        completedCount={completedCount}
        readCount={readCount}
        comodines={state.comodines}
        onEnter={enterOffice}
        onArchive={() => goArchive('home')}
        onToggleSound={toggleSound}
        onReset={resetAll}
      />
    );
  } else if (state.screen === 'archive') {
    content = (
      <ArchiveScreen
        state={state}
        onBack={closeArchive}
        onToggleRead={toggleRead}
      />
    );
  } else if (
    state.screen === 'map' ||
    !currentMission ||
    (state.screen === 'reward' && !state.lastReward)
  ) {
    screenKey = 'map';
    content = (
      <MapScreen
        state={state}
        missions={MISSIONS}
        readCount={readCount}
        comodines={state.comodines}
        onStartMission={startMission}
        onArchive={() => goArchive('map')}
        onHome={goHome}
        onToggleSound={toggleSound}
      />
    );
  } else if (state.screen === 'dialogue') {
    content = (
      <DialogueScreen
        mission={currentMission}
        index={state.dialogueIndex}
        soundOn={state.soundOn}
        onAdvance={advanceDialogue}
        onSkip={skipDialogue}
        onExit={goMap}
      />
    );
  } else if (state.screen === 'minigame') {
    content = (
      <MinigameScreen
        mission={currentMission}
        soundOn={state.soundOn}
        comodines={state.comodines}
        onUseComodin={useComodin}
        onComplete={completeMinigame}
        onExit={goMap}
      />
    );
  } else if (state.screen === 'reward') {
    content = (
      <RewardScreen
        mission={currentMission}
        reward={state.lastReward}
        onMap={goMap}
        onReplay={replay}
      />
    );
  } else {
    screenKey = 'map';
    content = (
      <MapScreen
        state={state}
        missions={MISSIONS}
        readCount={readCount}
        comodines={state.comodines}
        onStartMission={startMission}
        onArchive={() => goArchive('map')}
        onHome={goHome}
        onToggleSound={toggleSound}
      />
    );
  }

  return (
    <div className="app">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${screenKey}-${state.currentMissionId || 'none'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {content}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
