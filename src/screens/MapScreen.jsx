import { motion } from 'framer-motion';
import { playTap } from '../audio.js';

function statusOf(index, missions, completed) {
  if (completed[missions[index].id]) return 'done';
  if (index === 0 || completed[missions[index - 1].id]) return 'open';
  return 'locked';
}

const STATUS_LABEL = {
  done: 'Completada',
  open: 'Disponible',
  locked: 'Bloqueada',
};

export default function MapScreen({
  chapter,
  progress,
  soundOn,
  onStartMission,
  onArchive,
  onHome,
  onToggleSound,
}) {
  const missions = chapter.missions;
  const readCount = Object.keys(progress.readArticles || {}).length;

  return (
    <section className="screen map-screen">
      <header className="map-header">
        <button type="button" className="round-btn" onClick={onHome} aria-label="Capítulos">
          ‹
        </button>
        <h1 className="map-title">{chapter.short}</h1>
        <div className="map-pills">
          <span className="pill">⚡ {progress.xp}</span>
          <button
            type="button"
            className="round-btn sound"
            onClick={onToggleSound}
            aria-label={soundOn ? 'Apagar sonido' : 'Activar sonido'}
          >
            {soundOn ? '🔊' : '🔇'}
          </button>
        </div>
      </header>

      <p className="map-sub">
        {chapter.title}. Completá las misiones en orden. · 🃏 {progress.comodines}{' '}
        comodines
      </p>

      <div className="mission-path">
        {missions.map((mission, index) => {
          const status = statusOf(index, missions, progress.completed);
          return (
            <motion.div
              key={mission.id}
              className={`mission-stop ${status} accent-${mission.accent}`}
              initial={{ opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                delay: index * 0.05,
                type: 'spring',
                stiffness: 260,
                damping: 24,
              }}
            >
              <div className="mission-node">
                {status === 'done' ? '✓' : mission.icon}
              </div>

              <div className="mission-card">
                <div className="mission-top">
                  <span className="mission-order">Misión {mission.order}</span>
                  <span className={`status-badge ${status}`}>
                    {STATUS_LABEL[status]}
                  </span>
                </div>
                <h2 className="mission-title">{mission.title}</h2>
                <p className="mission-subtitle">{mission.subtitle}</p>

                <button
                  type="button"
                  className={`mission-btn ${status === 'locked' ? 'locked' : ''}`}
                  disabled={status === 'locked'}
                  onClick={() => {
                    if (status !== 'locked') {
                      playTap(soundOn);
                      onStartMission(mission.id);
                    }
                  }}
                >
                  {status === 'done'
                    ? 'Repetir'
                    : status === 'open'
                      ? 'Jugar'
                      : 'Bloqueada'}
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      <button type="button" className="archive-card" onClick={onArchive}>
        <span className="archive-icon">📚</span>
        <span className="archive-text">
          <strong>Archivo · {chapter.short}</strong>
          <small>
            {chapter.archiveLabel} · {readCount}/{chapter.articles.length} leídos
          </small>
        </span>
        <span className="archive-chevron" aria-hidden="true">
          ›
        </span>
      </button>
    </section>
  );
}
