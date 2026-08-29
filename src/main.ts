import "./style.css";

/**
 * PaintIt — entry point.
 *
 * Scaffolding only. This wires up the canvas and draws a single placeholder
 * frame so `npm run dev` shows something. There is no game loop, input
 * handling, or state yet — that will live under `src/game/`.
 */

const canvas = document.querySelector<HTMLCanvasElement>("#game");
if (!canvas) {
  throw new Error('PaintIt: <canvas id="game"> was not found in index.html');
}

const ctx = canvas.getContext("2d");
if (!ctx) {
  throw new Error("PaintIt: 2D canvas context is unavailable");
}

ctx.fillStyle = "#0b0c12";
ctx.fillRect(0, 0, canvas.width, canvas.height);

ctx.textAlign = "center";
ctx.textBaseline = "middle";

ctx.fillStyle = "#e8e8ef";
ctx.font = "600 32px system-ui, sans-serif";
ctx.fillText("PaintIt", canvas.width / 2, canvas.height / 2 - 14);

ctx.fillStyle = "#8a8da0";
ctx.font = "400 16px system-ui, sans-serif";
ctx.fillText(
  "scaffolding — game not implemented yet",
  canvas.width / 2,
  canvas.height / 2 + 22,
);
