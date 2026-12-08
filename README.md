# Oficina 500

Hub de juegos narrativos 2D, mobile-first, para estudiar normativa uruguaya a
través de misiones con NPCs, diálogos y minijuegos de arrastrar.

## Capítulos

El jugador elige el capítulo desde el menú principal. Cada capítulo guarda su
propio XP, misiones completadas, artículos leídos y comodines.

- **Decreto 500/991** — Procedimiento administrativo. 10 misiones y archivo de
  los artículos 1 a 135.
- **TOCAF (Decreto 150/012)** — Contabilidad y Administración Financiera.
  50 misiones en modo historia y archivo de los artículos 1 a 79 y 93 a 148
  (Título Preliminar y Títulos I, III, IV, V y VI). Quedan afuera el Título II
  (Patrimonio) y el Título VII (Disposiciones complementarias).

## Loop de juego

1. **Diálogo**: un NPC plantea una situación de la oficina.
2. **Lección**: tarjetas interactivas que explican el artículo, punto por punto
   (se aprende antes de jugar).
3. **Minijuego**: clasificar, ordenar, explorar caminando por la oficina,
   completar frases o unir parejas. Se puede arrastrar o tocar.
4. **Ficha didáctica + recompensa**: se consolida el concepto, se gana XP y una
   insignia.

**Se aprende jugando**: cada misión enseña el punto en el diálogo del NPC y el
minijuego lo pone a prueba al instante. No hace falta leer el archivo antes de
jugar.

## Comodines

Cada capítulo arranca con **3 comodines**. Durante un desafío, el botón `🃏`
abre una consulta con los artículos de esa misión y consume un comodín. Cada
misión completada por primera vez otorga **+1 comodín**.

## Archivo

Cada capítulo tiene un archivo con sus artículos, agrupados por sección, con
búsqueda y progreso de lectura. En el TOCAF los resúmenes se generaron a partir
del texto real del PDF del TOCAF 2026.

## Stack

- React 18 + Vite 4
- framer-motion (animaciones, drag y Reorder)
- canvas-confetti (recompensas)
- WebAudio (sonido opcional generado, sin archivos)
- Persistencia total en `localStorage` (`oficina500.game.v2`, con migración
  automática desde la versión anterior)

## Desarrollo

```bash
npm install
npm run dev -- --host
```

## Build

```bash
npm run build
npm run preview
```

## Deploy en Vercel

El repo está conectado a Vercel: cada push a `main` redeploya solo. Build:
`npm run build`, salida `dist`.

## Estructura

- `src/chapters.js` — registro de capítulos.
- `src/content.js` / `src/articles.js` — Decreto 500.
- `src/tocaf.js` / `src/tocafArticles.js` — TOCAF.
- `src/game.js` — estado multi-capítulo y persistencia.
- `src/components/` — avatares SVG, escena 2D, minijuegos.
- `src/screens/` — menú, mapa, archivo, diálogo, minijuego y recompensa.
