import { motion } from 'framer-motion';

export default function Home({
  chapters,
  progress,
  soundOn,
  onOpenChapter,
  onToggleSound,
  onReset,
}) {
  const totalXp = chapters.reduce(
    (sum, chapter) => sum + ((progress[chapter.id] || {}).xp || 0),
    0,
  );

  function handleReset() {
    if (window.confirm('¿Borrar todo el progreso de todos los capítulos?')) {
      onReset();
    }
  }

  return (
    <section className="screen home-screen">
      <div className="home-deco" aria-hidden="true">
        <span className="deco-blob deco-1" />
        <span className="deco-blob deco-2" />
        <span className="deco-badge">500</span>
      </div>

      <motion.div
        className="home-content"
        initial={{ opacity: 0, y: 22 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 240, damping: 22 }}
      >
        <div className="home-logo">500</div>
        <h1 className="home-title">Oficina 500</h1>
        <p className="home-sub">Elegí un capítulo y estudiá jugando.</p>

        <div className="home-total">
          <span className="pill">⚡ {totalXp} XP total</span>
        </div>

        <div className="chapter-list">
          {chapters.map((chapter) => {
            const p = progress[chapter.id] || {};
            const done = Object.keys(p.completed || {}).length;
            const read = Object.keys(p.readArticles || {}).length;
            const pct = Math.round((done / chapter.missions.length) * 100);

            return (
              <motion.button
                type="button"
                key={chapter.id}
                className={`chapter-card accent-${chapter.accent}`}
                onClick={() => onOpenChapter(chapter.id)}
                whileTap={{ scale: 0.98 }}
                whileHover={{ scale: 1.01 }}
              >
                <span className="chapter-icon">{chapter.icon}</span>

                <span className="chapter-body">
                  <span className="chapter-title">{chapter.title}</span>
                  <span className="chapter-sub">{chapter.subtitle}</span>

                  <span className="chapter-bar" aria-hidden="true">
                    <span
                      className="chapter-bar-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </span>

                  <span className="chapter-meta">
                    🏅 {done}/{chapter.missions.length} misiones · 📚 {read}/
                    {chapter.articles.length} · ⚡ {p.xp || 0}
                  </span>
                  <span className="chapter-meta">
                    🃏 {p.comodines == null ? 3 : p.comodines} comodines
                  </span>
                </span>

                <span className="chapter-chevron" aria-hidden="true">
                  ›
                </span>
              </motion.button>
            );
          })}
        </div>

        <div className="home-footer">
          <button
            type="button"
            className="icon-btn"
            onClick={onToggleSound}
            aria-pressed={soundOn}
          >
            {soundOn ? '🔊 Sonido' : '🔇 Silencio'}
          </button>
          <button type="button" className="icon-btn danger" onClick={handleReset}>
            Reiniciar progreso
          </button>
        </div>
      </motion.div>
    </section>
  );
}
