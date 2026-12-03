import Avatar from '../components/Avatar.jsx';
import ClassifyGame from '../components/ClassifyGame.jsx';
import OrderGame from '../components/OrderGame.jsx';
import ExploreGame from '../components/ExploreGame.jsx';
import FillGame from '../components/FillGame.jsx';
import MatchGame from '../components/MatchGame.jsx';

const GAMES = {
  classify: ClassifyGame,
  order: OrderGame,
  explore: ExploreGame,
  fill: FillGame,
  match: MatchGame,
};

export default function MinigameScreen({ mission, soundOn, onComplete, onExit }) {
  const Game = GAMES[mission.minigame.type] || ClassifyGame;
  const accent = mission.accent;

  return (
    <section className={`screen mini-screen accent-${accent}`}>
      <header className="mini-header">
        <button type="button" className="round-btn" onClick={onExit} aria-label="Volver al mapa">
          ‹
        </button>
        <span className="mini-npc">
          <Avatar variant={mission.npc.avatar} size={38} />
        </span>
        <div className="mini-titles">
          <span className="mini-mission">{mission.title}</span>
          <span className="mini-sub">{mission.subtitle}</span>
        </div>
      </header>

      <div className="mini-body">
        <Game game={mission.minigame} soundOn={soundOn} onComplete={onComplete} />
      </div>
    </section>
  );
}
