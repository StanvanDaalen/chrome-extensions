// Tekent het werkbalk-icoon in de stijl van de andere extensies (Video Snap, Now Playing, VPN):
// een wit symbool zonder vakje, met een dun donker randje zodat het ook op een lichte
// werkbalk zichtbaar blijft.
//   - Booster uit / geen site: speaker met streep, gelijk aan icons/toolbar16.png en toolbar32.png.
//   - Booster aan: het percentage, met eronder het volumebalkje in de kleur van de site.
// Werkt in de service worker (OffscreenCanvas) en in een gewone pagina.

(function (root) {
  const EDGE = "#202020";
  const WHITE = "#FFFFFF";
  const TRACK = "#6A6A6A";

  // 4x7 pixelcijfers voor het 16px-icoon (schermen op 100%): blijven scherp, waar een
  // gewoon lettertype op die grootte wazig wordt.
  const DIGITS = {
    0: ["0110", "1001", "1001", "1001", "1001", "1001", "0110"],
    1: ["0010", "0110", "0010", "0010", "0010", "0010", "0111"],
    2: ["0110", "1001", "0001", "0010", "0100", "1000", "1111"],
    3: ["1110", "0001", "0001", "0110", "0001", "0001", "1110"],
    4: ["0010", "0110", "1010", "1010", "1111", "0010", "0010"],
    5: ["1111", "1000", "1110", "0001", "0001", "1001", "0110"],
    6: ["0110", "1000", "1000", "1110", "1001", "1001", "0110"],
    7: ["1111", "0001", "0010", "0010", "0100", "0100", "0100"],
    8: ["0110", "1001", "1001", "0110", "1001", "1001", "0110"],
    9: ["0110", "1001", "1001", "0111", "0001", "0001", "0110"],
  };

  const fraction = (level) => Math.max(0, Math.min(1, level || 0));

  // Rechthoeken [x, y, breedte, hoogte, kleur]: eerst overal het donkere randje, dan de kleuren.
  function blocks(g, list) {
    g.fillStyle = EDGE;
    for (const [x, y, w, h] of list) g.fillRect(x - 1, y - 1, w + 2, h + 2);
    for (const [x, y, w, h, color] of list) {
      g.fillStyle = color;
      g.fillRect(x, y, w, h);
    }
  }

  // Lijn of vlak met een donker randje eromheen.
  function edged(g, path, width, color, fill) {
    const p = new Path2D(path);
    g.lineCap = g.lineJoin = "round";
    g.strokeStyle = EDGE;
    g.lineWidth = width + 1.8;
    g.stroke(p);
    g.strokeStyle = g.fillStyle = color;
    if (fill) g.fill(p);
    g.lineWidth = width;
    if (width) g.stroke(p);
  }

  // Dezelfde tekeningen als toolbar16.png en toolbar32.png.
  function speaker16(g) {
    edged(g, "M9.7 1.32A7 7 0 0 1 9.7 10.68", 1.8, WHITE);
    edged(g, "M1 4H3.5L7 1V11L3.5 8H1Z", 0, WHITE, true);
    blocks(g, [[1, 13, 14, 2, WHITE]]);
  }

  function speaker32(g) {
    edged(g, "M18.45 5.65A8 8 0 0 1 18.45 16.35M23.53 2.38A14 14 0 0 1 23.53 19.62", 2.8, WHITE);
    edged(g, "M3 6.82H7.98L14 2.9V19.1L7.98 15.18H3Z", 2, WHITE, true);
    edged(g, "M4 27.5H25", 3, WHITE);
  }

  function percent16(g, text, level, color) {
    const digits = text.replace(/\D/g, "").slice(0, 3);
    const list = [];
    let x = Math.floor((16 - (digits.length * 5 - 1)) / 2);
    for (const ch of digits) {
      DIGITS[ch].forEach((row, y) => {
        for (let i = 0; i < 4; i++) if (row[i] === "1") list.push([x + i, 3 + y, 1, 1, WHITE]);
      });
      x += 5;
    }
    list.push([1, 13, 14, 2, TRACK], [1, 13, Math.max(2, Math.round(14 * fraction(level))), 2, color]);
    blocks(g, list);
  }

  function percent32(g, text, level, color) {
    // Cijfers zo groot als past
    const font = (px) => `700 ${px}px "Segoe UI", system-ui, sans-serif`;
    let px = 20;
    g.font = font(px);
    px = Math.min(px, (px * 29) / g.measureText(text).width);
    g.font = font(px);
    g.textAlign = "center";
    g.textBaseline = "alphabetic";
    g.lineJoin = "round";
    g.strokeStyle = EDGE;
    g.lineWidth = 2;
    const y = 12 + px * 0.35; // cijfers zijn ongeveer 0,7 keer de lettergrootte hoog
    g.strokeText(text, 16, y);
    g.fillStyle = WHITE;
    g.fillText(text, 16, y);

    edged(g, "M4 27.5H28", 3, TRACK);
    g.strokeStyle = color;
    g.lineWidth = 3;
    g.stroke(new Path2D(`M4 27.5H${4 + 24 * fraction(level)}`));
  }

  // opts: { size (16, of een andere maat: dan de tekening van 32), text (bijv. "250") of null,
  //         level 0..1 (balk), color (kleur van het gevulde balkje, bijv. de merkkleur van de site) }
  function draw(g, { size, text = null, level = null, color = null }) {
    const small = size <= 16;
    g.clearRect(0, 0, size, size);
    g.save();
    g.scale(size / (small ? 16 : 32), size / (small ? 16 : 32));
    if (text) (small ? percent16 : percent32)(g, String(text), level, color || WHITE);
    else (small ? speaker16 : speaker32)(g);
    g.restore();
  }

  // ImageData voor chrome.action.setIcon
  function imageData(size, opts) {
    const c = new OffscreenCanvas(size, size);
    const g = c.getContext("2d");
    draw(g, { ...opts, size });
    return g.getImageData(0, 0, size, size);
  }

  root.ToolbarIcon = { draw, imageData };
})(typeof self !== "undefined" ? self : window);
