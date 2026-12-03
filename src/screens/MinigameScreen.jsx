import { useState } from 'react';
import Avatar from '../components/Avatar.jsx';
import ClassifyGame from '../components/ClassifyGame.jsx';
import OrderGame from '../components/OrderGame.jsx';
import ExploreGame from '../components/ExploreGame.jsx';
import FillGame from '../components/FillGame.jsx';
import MatchGame from '../components/MatchGame.jsx';
import { ARTICLES } from '../articles.js';
import { getMissionResources } from '../content.js';

const GAMES = {
  classify: ClassifyGame,
  order: OrderGame,
  explore: ExploreGame,
  fill: FillGame,
  match: MatchGame,
};

export default function MinigameScreen({
  mission,
  soundOn,
  comodines,
  onUseComodin,
  onComplete,
  onExit,
}) {
  const Game = GAMES[mission.minigame.type] || ClassifyGame;
  const accent = mission.accent;
  const [showResources, setShowResources] = useState(false);

  const resources = getMissionResources(mission.id)
    .map((n) => ARTICLES.find((article) => article.n === n))
    .filter(Boolean);

  function openResources() {
    if (comodines <= 0) return;
    onUseComodin();
    setShowResources(true);
  }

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
        <button
          type="button"
          className="comodin-btn"
          onClick={openResources}
          disabled={comodines <= 0}
          aria-label={`Consultar recursos. Te quedan ${comodines} comodines.`}
        >
          🃏 {comodines}
        </button>
      </header>

      <div className="mini-body">
        <Game game={mission.minigame} soundOn={soundOn} onComplete={onComplete} />
      </div>

      {showResources && (
        <div
          className="resource-backdrop"
          onClick={() => setShowResources(false)}
          role="presentation"
        >
          <div
            className="resource-card"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="resource-head">
              <span className="resource-title-main">🔍 Consulta</span>
              <span className="resource-count">🃏 {comodines}</span>
            </div>
            <p className="resource-sub">Artículos de esta misión</p>

            <div className="resource-list">
              {resources.map((article) => (
                <div className="resource-item" key={article.n}>
                  <span className="resource-num">Art. {article.n}</span>
                  <span className="resource-name">{article.title}</span>
                  <span className="resource-summary">{article.summary}</span>
                </div>
              ))}
            </div>

            <button
              type="button"
              className="btn btn-primary btn-wide"
              onClick={() => setShowResources(false)}
            >
              Volver al desafío
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
