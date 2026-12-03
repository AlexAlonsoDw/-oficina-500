import { motion } from 'framer-motion';

export default function RewardScreen({ mission, reward, onMap, onReplay }) {
  const firstTime = !reward || reward.firstTime;
  const gained = reward ? reward.xp : 0;

  return (
    <section className="screen reward-screen">
      <motion.div
        className="reward-card"
        initial={{ scale: 0.85, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 20 }}
      >
        <motion.div
          className="reward-badge"
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 280, damping: 12, delay: 0.1 }}
        >
          {mission.reward.badge}
        </motion.div>

        <h2 className="reward-title">
          {firstTime ? '¡Misión completada!' : '¡Repaso completado!'}
        </h2>
        <p className="reward-mission">{mission.title}</p>

        {firstTime ? (
          <div className="reward-xp">+{gained} XP</div>
        ) : (
          <div className="reward-xp muted">Sin XP extra: ya la habías completado</div>
        )}

        <div className="teach-card">
          <p className="teach-title">{mission.teach.title}</p>
          <ul className="teach-list">
            {mission.teach.points.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        <button type="button" className="btn btn-primary btn-xl btn-wide" onClick={onMap}>
          Volver al mapa
        </button>
        <button type="button" className="btn btn-ghost btn-wide" onClick={onReplay}>
          Repetir misión
        </button>
      </motion.div>
    </section>
  );
}
