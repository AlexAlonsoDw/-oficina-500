const VARIANTS = {
  elena: {
    skin: '#f3c9a6',
    hair: '#6b3f2a',
    shirt: '#2563eb',
    style: 'bun',
    glasses: false,
    mustache: false,
  },
  mateo: {
    skin: '#e7b28b',
    hair: '#262626',
    shirt: '#16a34a',
    style: 'short',
    glasses: true,
    mustache: false,
  },
  archivo: {
    skin: '#d9a679',
    hair: '#b8b8b8',
    shirt: '#7c3aed',
    style: 'short',
    glasses: true,
    mustache: true,
  },
  sofia: {
    skin: '#f6d2b2',
    hair: '#3b241a',
    shirt: '#db2777',
    style: 'long',
    glasses: false,
    mustache: false,
  },
  vos: {
    skin: '#f0c39c',
    hair: '#2b2b2b',
    shirt: '#f59e0b',
    style: 'short',
    glasses: false,
    mustache: false,
  },
};

export default function Avatar({ variant = 'elena', size = 120, className = '' }) {
  const v = VARIANTS[variant] || VARIANTS.elena;
  const ink = '#1f2937';

  return (
    <svg
      viewBox="0 0 120 140"
      width={size}
      height={(size * 140) / 120}
      className={className}
      role="img"
      aria-label={`Retrato de ${variant}`}
    >
      {/* Pelo largo: capa de atrás */}
      {v.style === 'long' && (
        <>
          <rect x="24" y="50" width="13" height="46" rx="6" fill={v.hair} stroke={ink} strokeWidth="3" />
          <rect x="83" y="50" width="13" height="46" rx="6" fill={v.hair} stroke={ink} strokeWidth="3" />
        </>
      )}

      {/* Cuerpo / camisa */}
      <path
        d="M22 140 C22 110 40 98 60 98 C80 98 98 110 98 140 Z"
        fill={v.shirt}
        stroke={ink}
        strokeWidth="3"
      />

      {/* Cuello */}
      <rect x="52" y="84" width="16" height="18" fill={v.skin} stroke={ink} strokeWidth="3" />

      {/* Cabeza */}
      <circle cx="60" cy="60" r="30" fill={v.skin} stroke={ink} strokeWidth="3" />

      {/* Pelo: gorro superior */}
      {v.style === 'short' && (
        <path
          d="M31 58 C31 30 89 30 89 58 C86 40 74 34 60 34 C46 34 34 40 31 58 Z"
          fill={v.hair}
          stroke={ink}
          strokeWidth="3"
        />
      )}
      {v.style === 'bun' && (
        <>
          <circle cx="60" cy="18" r="12" fill={v.hair} stroke={ink} strokeWidth="3" />
          <path
            d="M31 58 C31 30 89 30 89 58 C86 40 74 34 60 34 C46 34 34 40 31 58 Z"
            fill={v.hair}
            stroke={ink}
            strokeWidth="3"
          />
        </>
      )}
      {v.style === 'long' && (
        <path
          d="M31 60 C31 30 89 30 89 60 C87 40 74 34 60 34 C46 34 33 40 31 60 Z"
          fill={v.hair}
          stroke={ink}
          strokeWidth="3"
        />
      )}

      {/* Mejillas */}
      <circle cx="42" cy="68" r="4" fill="#fca5a5" opacity="0.5" />
      <circle cx="78" cy="68" r="4" fill="#fca5a5" opacity="0.5" />

      {/* Ojos */}
      <circle cx="50" cy="60" r="3.2" fill={ink} />
      <circle cx="70" cy="60" r="3.2" fill={ink} />

      {/* Sonrisa */}
      <path
        d="M52 72 Q60 79 68 72"
        fill="none"
        stroke={ink}
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Bigote */}
      {v.mustache && (
        <path
          d="M49 76 Q55 72 60 76 Q65 72 71 76 Q65 80 60 78 Q55 80 49 76 Z"
          fill={v.hair}
          stroke={ink}
          strokeWidth="2"
        />
      )}

      {/* Anteojos */}
      {v.glasses && (
        <>
          <circle cx="50" cy="60" r="9" fill="none" stroke={ink} strokeWidth="3" />
          <circle cx="70" cy="60" r="9" fill="none" stroke={ink} strokeWidth="3" />
          <line x1="59" y1="60" x2="61" y2="60" stroke={ink} strokeWidth="3" />
        </>
      )}
    </svg>
  );
}
