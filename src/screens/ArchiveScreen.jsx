import { useMemo, useState } from 'react';
import { ARTICLES, SECTIONS } from '../articles.js';

function ArticleCard({ article, read, onToggle }) {
  return (
    <button
      type="button"
      className={`article-card${read ? ' read' : ''}`}
      onClick={() => onToggle(article.n)}
    >
      <span className="article-num">Art. {article.n}</span>
      <span className="article-body">
        <span className="article-title">{article.title}</span>
        <span className="article-summary">{article.summary}</span>
      </span>
      <span className="article-check" aria-hidden="true">
        {read ? '✓' : ''}
      </span>
    </button>
  );
}

export default function ArchiveScreen({ state, onBack, onToggleRead }) {
  const read = state.readArticles || {};
  const readCount = Object.keys(read).length;
  const total = ARTICLES.length;
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState(() => new Set([SECTIONS[0].id]));

  const cleanQuery = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!cleanQuery) return null;
    return ARTICLES.filter(
      (article) =>
        String(article.n).includes(cleanQuery) ||
        article.title.toLowerCase().includes(cleanQuery) ||
        article.summary.toLowerCase().includes(cleanQuery),
    );
  }, [cleanQuery]);

  function toggleSection(id) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const pct = Math.round((readCount / total) * 100);

  return (
    <section className="screen archive-screen">
      <header className="archive-header">
        <button type="button" className="round-btn" onClick={onBack} aria-label="Volver">
          ‹
        </button>
        <h1 className="archive-title">Archivo del decreto</h1>
        <span className="pill">📖 {readCount}/{total}</span>
      </header>

      <p className="archive-sub">
        Artículos 1 a 135 del Decreto 500/991. Tocá un artículo para marcarlo como
        leído.
      </p>

      <div className="archive-progress">
        <div className="archive-progress-fill" style={{ width: `${pct}%` }} />
      </div>

      {readCount === total && (
        <p className="archive-complete">
          🏆 ¡Archivo completo! Leíste los 135 artículos.
        </p>
      )}

      <input
        className="archive-search"
        type="search"
        inputMode="search"
        placeholder="Buscar por número o texto..."
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />

      {matches ? (
        <div className="article-list search-results">
          {matches.map((article) => (
            <ArticleCard
              key={article.n}
              article={article}
              read={!!read[article.n]}
              onToggle={onToggleRead}
            />
          ))}
          {matches.length === 0 && (
            <p className="archive-empty">No encontramos artículos con esa búsqueda.</p>
          )}
        </div>
      ) : (
        <div className="archive-sections">
          {SECTIONS.map((section) => {
            const items = ARTICLES.filter(
              (article) => article.n >= section.from && article.n <= section.to,
            );
            const done = items.filter((article) => read[article.n]).length;
            const isOpen = openIds.has(section.id);

            return (
              <div className="archive-section" key={section.id}>
                <button
                  type="button"
                  className="section-head"
                  onClick={() => toggleSection(section.id)}
                  aria-expanded={isOpen}
                >
                  <span className={`section-dot accent-${section.accent}`} />
                  <span className="section-name">{section.title}</span>
                  <span className="section-range">
                    Arts. {section.from}-{section.to}
                  </span>
                  <span className="section-count">
                    {done}/{items.length}
                  </span>
                  <span className="section-chevron" aria-hidden="true">
                    {isOpen ? '▾' : '▸'}
                  </span>
                </button>

                {isOpen && (
                  <div className="article-list">
                    {items.map((article) => (
                      <ArticleCard
                        key={article.n}
                        article={article}
                        read={!!read[article.n]}
                        onToggle={onToggleRead}
                      />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
