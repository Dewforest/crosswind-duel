"use strict";
// Court coordinates match the exported simulation. All art is drawn here.
const paint = (() => {
  const canvas = document.getElementById("sky");
  const ctx = canvas.getContext("2d");
  const ink = "#102c55",
    gold = "#ffd852",
    paper = "#fffdf1";
  const colors = ["#1765ef", "#ff613c"];
  const twoPi = Math.PI * 2;
  const quiet = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ratio, extra;
  function resize() {
    const box = canvas.getBoundingClientRect();
    ratio = Math.min(2.5, Math.max(1, (devicePixelRatio * box.width) / 1200));
    canvas.width = Math.round(1200 * ratio);
    canvas.height = Math.round((canvas.width * box.height) / box.width);
    extra = (canvas.height / ratio - 520) / 2;
    ctx.setTransform(ratio, 0, 0, ratio, 0, extra * ratio);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
  }
  resize();
  new ResizeObserver(resize).observe(canvas);
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function art(path, fill, stroke, width = 4) {
    const shape = new Path2D(path);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(shape);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(shape);
    }
  }
  function dot(x, y, r, fill, stroke, width = 3) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, twoPi);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  function text(
    msg,
    x,
    y,
    size,
    color,
    edge,
    width = 4,
    style = "italic 1000",
  ) {
    ctx.font =
      style + " " + size + 'px "Arial Black","Avenir Next",Arial,sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    if (edge) {
      ctx.strokeStyle = edge;
      ctx.lineWidth = width;
      ctx.strokeText(msg, x, y);
    }
    ctx.fillStyle = color;
    ctx.fillText(msg, x, y);
  }
  function cloud(x, y, z, fill) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(z, z);
    art(
      "M-105 12Q-101 -12 -72 -10Q-79 -38 -48 -33C-34 -87 31 -75 36 -38Q64 -47 73 -16Q109 -18 113 12Z",
      fill,
    );
    ctx.restore();
  }
  function horizon(t, menu) {
    const sky = ctx.createLinearGradient(0, -extra, 0, 520 + extra);
    sky.addColorStop(0, "#66c8ff");
    sky.addColorStop(0.66, "#c3f5fa");
    sky.addColorStop(1, "#fff5d1");
    rect(0, -extra - 1, 1200, 522 + extra * 2, sky);
    dot(924, 112, 95, "#fff6bf");
    dot(924, 112, 105, null, "#fff6bf8c", 2);
    for (let i = 0; i < 19; i++) {
      const x = ((i * 181 + t * (7 + (i % 4) * 3)) % 1690) - 205;
      cloud(x, 22 + ((i * 93) % 381), 0.31 + (i % 5) * 0.23, "#ffffff69");
    }
    for (let i = 0; i < 5; i++) {
      const x = ((t * 23 + i * 369) % 1650) - 240,
        y = 70 + ((i * 131) % 315);
      art("M" + x + " " + y + "q 66 -13 151 -5t41 -12", null, "#ffffff8c", 2.4);
    }
    // Distant ridges, pylons and the rail of the floating arena.
    art(
      "M0 388L105 314 194 414 307 351 389 421 542 368 685 426 750 377 838 412 1042 310 1200 404V620H0Z",
      "#9bdcde",
    );
    for (let i = 0; i < 24; i++) {
      const h = 10 + ((i * 31) % 65);
      rect(i * 53, 470 - h, 42, h + 14, "#70c7d0");
      rect(i * 53 + 7, 478 - h, 6, 6, "#d9f8ec");
    }
    const dy = extra * 0.45;
    for (const mirror of [false, true]) {
      ctx.save();
      if (mirror) {
        ctx.translate(1200, 0);
        ctx.scale(-1, 1);
      }
      ctx.translate(0, dy);
      art("M0 391L264 447 493 476H604V900H0Z", "#3a97b4", "#3988a2", 3);
      for (let i = 0; i < 16; i++) {
        const x = i * 35,
          y = 398 + x * 0.17;
        rect(
          x,
          y,
          23,
          10,
          i % 3 === 0 ? "#ffc949" : i % 2 ? "#d9f5f1" : "#6acfce",
        );
      }
      for (let i = 0; i < 5; i++) {
        const x = 6 + i * 85,
          y = 401 + x * 0.18;
        rect(x - 2, y - 37, 4, 46, ink);
        art(
          "M" + x + " " + (y - 37) + "l28 5 -28 11z",
          i % 2 ? gold : colors[mirror ? 1 : 0],
        );
      }
      art("M-2 450L490 494H610V940H-2Z", ink);
      art("M-2 462L358 492 -2 482Z", "#5188bd");
      for (let i = 0; i < 4; i++)
        cloud(-10 + i * 154, 555 + (i % 2) * 34, 1.27, "#ffffff");
      ctx.restore();
    }
    if (menu) {
      cloud(47, 184, 1.7, "#f7fffb");
      cloud(1135, 390, 1.15, "#fffef3");
      ctx.save();
      ctx.translate(221, 89);
      ctx.rotate(-0.24);
      art("M-240 -24H0M-210 3H0M-141 30H12", null, "#fff9", 5);
      art("M0 0L76 -11 12 23 15 10Z", paper, ink, 3);
      art("M15 10L76 -11 21 16 20 26Z", gold, ink, 2);
      ctx.restore();
    }
  }
  function pilot(side, x, y, tilt, z, stunned) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(side ? -z : z, z);
    ctx.rotate(tilt);
    const color = colors[side];
    // Original racing gliders. A swept fin and split exhaust make the direction legible.
    art("M-41 1 Q-78 -18 -114 -2L-99 5 -139 12Q-89 27 -42 21Z", "#fff9dc", ink);
    art("M-44 5L-89 6 -74 11 -103 13 -42 17Z", gold);
    art("M-58 -1L-86 -57 -42 -43 -14 -3Z", color, ink, 5);
    art("M-74 -38L-52 -31 -43 -20 -69 -28Z", paper);
    art(
      "M-55 -16Q-30 -37 15 -21Q39 -19 59 8L54 18Q18 43 -36 30L-58 18Z",
      color,
      ink,
      5,
    );
    art("M-37 24Q13 30 57 6L54 18Q16 41 -35 29Z", paper);
    art("M-59 -9L-41 -12V23L-58 20Z", "#304c7b", ink, 4);
    art("M-32 -20Q-30 -55 2 -52Q25 -50 38 -18L24 -9 -8 -9Z", paper, ink, 5);
    art("M-11 -45Q14 -52 32 -21L18 -16H-5Q-24 -17 -11 -45Z", ink);
    art("M-7 -41Q7 -43 17 -36L5 -36 -7 -29Z", "#9de8ff");
    if (stunned) art("M9 -31L19 -21M19 -31L9 -21", null, paper, 3);
    else art("M13 -30L18 -25 12 -24", null, gold, 3);
    art("M-33 7L8 4 -52 47 -80 42Z", color, ink, 5);
    art("M-56 25L-39 29 -51 37 -66 34Z", paper);
    dot(26, 6, 6, gold, ink, 3);
    dot(44, 4, 2, paper);
    ctx.restore();
  }
  function zone(side, running, lit, lock) {
    ctx.save();
    if (side) {
      ctx.translate(1200, 0);
      ctx.scale(-1, 1);
    }
    const fill = colors[side];
    ctx.beginPath();
    ctx.rect(146, 80, 146, 360);
    ctx.clip();
    rect(146, 80, 146, 360, lit ? "#fff9bdad" : fill + "34");
    rect(146, 80, 40, 360, "#ffd852c0");
    for (let y = -60; y < 600; y += 38)
      art("M146 " + y + "l147 94", null, lit ? "#fff9" : "#ffffff55", 13);
    rect(146, 80, 5, 360, ink);
    rect(187, 80, 3, 360, "#b06422");
    rect(287, 80, 5, 360, fill);
    ctx.restore();
    const cx = side ? 981 : 219;
    const label = lock
      ? "EARLY"
      : lit
        ? "HIT!"
        : running
          ? side
            ? "L"
            : "A"
          : "";
    if (label) text(label, cx, 457, lit ? 37 : 25, lit ? gold : paper, ink, 6);
  }
  function puck(g, t) {
    ctx.save();
    ctx.translate(g.x, g.y);
    ctx.rotate(t * 7.5);
    if (g.speed > 1000) dot(0, 0, 32, "#ff985d66");
    dot(0, 0, 22, gold, ink, 4);
    art("M-17 -9 Q2 -23 12 -12 L-4 -6 -8 6Z", paper);
    art("M-7 18Q14 18 18 -6L8 4 -1 6Z", "#f68627");
    dot(0, 0, 6, ink);
    ctx.restore();
  }
  function score(g, replay) {
    const more = extra > 40,
      shift = more ? -extra * 0.58 : 0;
    ctx.save();
    ctx.translate(600, shift + 47);
    ctx.scale(more ? 1.3 : 1, more ? 1.3 : 1);
    art("M-220 -28H220L192 30H-192Z", ink, ink);
    art("M-210 -23H-68L-50 23H-189Z", colors[0]);
    art("M210 -23H68L50 23H189Z", colors[1]);
    text("A", -177, 2, 23, paper);
    text(g.solo ? "CPU" : "L", 169, 2, g.solo ? 19 : 23, paper);
    text(g.left, -108, 2, 43, paper);
    text(g.right, 108, 2, 43, paper);
    text(
      g.instantDeath ? "OT" : Math.ceil(g.timeLeft / 120),
      0,
      2,
      37,
      g.timeLeft <= 600 ? gold : paper,
    );
    if (g.rally || replay)
      text(
        replay ? "REPLAY  /  ½×" : g.rally + " HIT" + (g.rally > 1 ? "S" : ""),
        0,
        55,
        23,
        ink,
        paper,
        4,
      );
    ctx.restore();
  }
  function render(g, t, replay, tail) {
    if (quiet) t = 0;
    horizon(t, !g);
    if (!g) {
      pilot(0, 110, 322 + Math.sin(t * 2) * 11, -0.26, 1.46, false);
      pilot(1, 1090, 194 + Math.cos(t * 1.9) * 12, 0.18, 1.35, false);
      for (const [x, y] of [
        [245, 284],
        [972, 305],
        [777, 54],
        [414, 416],
      ]) {
        ctx.save();
        ctx.translate(x, y + Math.sin(t * 1.8 + x) * 4);
        art("M0 -14L4 -4 13 0 4 4 0 15 -4 4 -13 0 -4 -4Z", gold, ink, 2.5);
        ctx.restore();
      }
      return;
    }
    for (const s of [0, 1]) {
      const incoming = g.receiver === s,
        locked = g.delay(s) > 0;
      zone(s, incoming, g.inZone && incoming && !locked, locked);
      const flick =
        !quiet && g.actor === s && ["save", "perfect"].includes(g.event)
          ? Math.max(0, 1 - (g.tick - g.eventTick) / 25)
          : 0;
      const y = 260 + (g.y - 260) * (incoming ? 0.92 : 0.34);
      pilot(
        s,
        s === 0 ? 79 + flick * 38 : 1121 - flick * 38,
        y,
        locked ? 0.28 : -0.08 - flick * 0.32,
        1,
        locked,
      );
    }
    for (let i = 0; i < tail.length; i++) {
      const [x, y, side] = tail[i];
      ctx.globalAlpha = ((i + 1) / tail.length) * 0.6;
      dot(x, y, 3 + (13 * i) / tail.length, colors[1 - side]);
    }
    ctx.globalAlpha = 1;
    const age = g.tick - g.eventTick;
    if (age < 53 && ["perfect", "save"].includes(g.event)) {
      const cx = g.actor ? 950 : 250;
      if (!quiet) {
        for (let i = 0; i < 10; i++) {
          const phi = i * 2.4,
            r = 15 + age * 2.3;
          dot(
            cx + Math.cos(phi) * r,
            253 + Math.sin(phi) * r,
            (6 * (53 - age)) / 53,
            i % 2 ? gold : paper,
          );
        }
      }
      if (g.event === "perfect")
        text("GUST!", cx, 115 - age * 0.4, 36, gold, ink, 7);
    }
    if (!g.countdown) puck(g, t);
    else if (g.tick < 240) {
      text(g.countdown > 120 ? "READY?" : "SET!", 600, 228, 74, paper, ink, 10);
      text(
        g.receiver ? "SERVE TO EAST   →" : "←   SERVE TO WEST",
        600,
        310,
        24,
        ink,
        paper,
      );
    } else {
      text(g.scorer ? "EAST  +1" : "WEST  +1", 600, 244, 67, paper, ink, 10);
      text(g.receiver ? "NEXT   →" : "←   NEXT", 600, 311, 24, ink, paper);
    }
    score(g, replay);
    if (g.instantDeath) text("NEXT POINT WINS", 600, 450, 25, gold, ink, 6);
  }
  return render;
})();
