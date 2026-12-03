# Oficina 500

Juego narrativo 2D, mobile-first, para memorizar el **Decreto N.º 500/991**
(Uruguay) a través de misiones con NPCs, diálogos y minijuegos de arrastrar.

## Loop de juego

1. **Diálogo**: un NPC te cuenta una situación de la oficina y te explica el
   concepto del decreto (con efecto máquina de escribir).
2. **Minijuego de arrastrar**: clasificás tarjetas en columnas o ordenás las
   partes de un acto. Podés arrastrar o tocar (fallback mobile).
3. **Ficha didáctica + recompensa**: se consolida el concepto, se gana XP y una
   insignia. Si fallás, el juego te marca el error y podés reintentar.

Diez misiones con cinco mecánicas distintas:

- **Clasificar**: principios (art. 2), plazos, notificaciones y tipos de acto.
- **Ordenar**: estructura del acto (art. 124) y ruta del procedimiento.
- **Explorar caminando por la oficina** (de día y de noche): encontrá objetos y
  descubrí el artículo que enseña cada uno.
- **Completar frases** arrastrando la palabra correcta a cada espacio.
- **Unir parejas** de término y definición.

## Comodines

El jugador arranca con **3 comodines**. Durante un desafío, el botón `🃏` abre
una **consulta** con los artículos de esa misión (los resúmenes del archivo) y
consume un comodín. Cada misión completada por primera vez otorga **+1 comodín**.
Los comodines se guardan en `localStorage` junto con el resto de la sesión.

## Archivo del decreto (arts. 1 a 135)

Además de las misiones, el juego incluye un **Archivo** con los **135 artículos
resumidos**, agrupados por sección del decreto (principios, iniciación,
escritos, documentación, piezas, sustanciación, terminación, notificaciones,
plazos, peticiones y actos). Tiene búsqueda por número o texto y progreso de
lectura: cada artículo se marca como leído al tocarlo y el avance se guarda en
`localStorage`. Se accede desde la Home y desde el Mapa de misiones.

## Stack

- React 18 + Vite 4
- framer-motion (animaciones, drag y Reorder)
- canvas-confetti (recompensas)
- WebAudio (sonido opcional generado, sin archivos)
- Persistencia total en `localStorage`

## Desarrollo

```bash
npm install
npm run dev -- --host
```

Abrí la URL que imprime Vite en el celular (misma red).

## Build

```bash
npm run build
npm run preview
```

## Deploy en Vercel

1. Subí el proyecto a GitHub.
2. Vercel → **Add New → Project** → importá el repo.
3. Vercel detecta Vite (`npm run build`, salida `dist`).
4. Deploy y abrí el `*.vercel.app` desde el celular.

> El deploy real requiere tu cuenta de Vercel.

## Persistencia

Clave: `oficina500.game.v1`. Guarda pantalla actual, misión, línea de diálogo,
XP, misiones completadas, insignias y sonido. Al recargar, retoma la sesión.

## Estructura

- `src/content.js` — misiones, diálogos, minijuegos y fichas didácticas.
- `src/game.js` — estado y persistencia.
- `src/components/` — avatares SVG, escena 2D, minijuegos.
- `src/screens/` — home, mapa, diálogo, minijuego y recompensa.
- `src/styles.css` — estética 2D flat y responsive.
