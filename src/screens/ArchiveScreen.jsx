import { useMemo, useState } from 'react';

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

export default function ArchiveScreen({ chapter, progress, onBack, onToggleRead }) {
  const articles = chapter.articles;
  const sections = chapter.sections;
  const read = progress.readArticles || {};
  const readCount = Object.keys(read).length;
  const total = articles.length;

  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState(
    () => new Set(sections.length ? [sections[0].id] : []),
  );

  const cleanQuery = query.trim().toLowerCase();

  const matches = useMemo(() => {
    if (!cleanQuery) return null;
    return articles.filter(
      (article) =>
        String(article.n).includes(cleanQuery) ||
        article.title.toLowerCase().includes(cleanQuery) ||
        article.summary.toLowerCase().includes(cleanQuery),
    );
  }, [cleanQuery, articles]);

  function toggleSection(id) {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  const pct = total ? Math.round((readCount / total) * 100) : 0;

  return (
    <section className="screen archive-screen">
      <header className="archive-header">
        <button type="button" className="round-btn" onClick={onBack} aria-label="Volver">
          ‹
        </button>
        <h1 className="archive-title">Archivo · {chapter.short}</h1>
        <span className="pill">📖 {readCount}/{total}</span>
      </header>

      <p className="archive-sub">
        {chapter.title} · {chapter.archiveLabel}. Tocá un artículo para marcarlo
        como leído.
      </p>

      <div className="archive-progress">
        <div className="archive-progress-fill" style={{ width: `${pct}%` }} />
      </div>

      {readCount === total && total > 0 && (
        <p className="archive-complete">
          🏆 ¡Archivo completo! Leíste los {total} artículos de este capítulo.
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
          {sections.map((section) => {
            const items = articles.filter(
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
