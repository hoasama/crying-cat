// Plays a sprite sheet (frames laid out left-to-right, top-to-bottom) in a loop.
(() => {
  const SHEET = 'crying_cat_dance/crying_cat_dance_sheet.png';
  const SIZE = 64, COLS = 8, COUNT = 64, FRAME_MS = 100; // 100 ms matches the source GIF
  const ASSETS = document.currentScript.dataset.assets || 'assets';
  const sheet = Object.assign(new Image(), { src: `${ASSETS}/${SHEET}` });

  const cv = document.getElementById('c'), g = cv.getContext('2d');
  cv.width = cv.height = SIZE;

  // Show the sprite at a whole multiple of its size (in device pixels) so every pixel stays square;
  // below 1x there is no whole multiple left, so shrink to fit rather than get cut off.
  const MAX_CSS = 192;
  const fit = () => {
    const dpr = window.devicePixelRatio || 1;
    const room = Math.min(innerWidth, innerHeight, MAX_CSS) * dpr;
    const device = room < SIZE ? room : Math.floor(room / SIZE) * SIZE;
    cv.style.width = cv.style.height = `${device / dpr}px`;
  };
  addEventListener('resize', fit);
  fit();

  let shown = -1;
  const loop = (ms) => {
    requestAnimationFrame(loop);
    const f = Math.floor(ms / FRAME_MS) % COUNT;
    if (f === shown || !sheet.complete || !sheet.naturalWidth) return; // redraw only when the frame changes
    shown = f;
    g.clearRect(0, 0, SIZE, SIZE);
    g.drawImage(sheet, (f % COLS) * SIZE, Math.floor(f / COLS) * SIZE, SIZE, SIZE, 0, 0, SIZE, SIZE);
  };
  requestAnimationFrame(loop);
})();
