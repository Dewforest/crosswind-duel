"use strict";
(() => {
  const id = (name) => document.getElementById(name);
  const pads = [id("west"), id("east")];
  const record = id("record");
  let best = 0;
  try {
    best = Number(localStorage.getItem("crosswind.best") || 0);
  } catch {
    record.title = "Record available for this session only";
  }
  record.textContent = best || "—";
  const ctx = { audio: null };
  let state,
    game,
    final,
    edges,
    pending,
    tail,
    previous,
    spare,
    replayEnd,
    until;
  let gameNumber = 0;
  const pairs = [
    ["TIDE", "EMBER"],
    ["NOVA", "RUSH"],
  ];
  let cup = null,
    shared = false,
    link = "";
  function callsigns() {
    if (cup) return cup.length === 2 ? cup : pairs[cup.length];
    return ["WEST", game?.solo ? "CPU" : "EAST"];
  }
  function nextPair() {
    final = game = null;
    tail = [];
    const [west, east] = callsigns();
    const steps = ["SEMI 1", "SEMI 2", "FINAL"];
    id("stage").textContent = "4P CUP    /    " + steps[cup.length];
    id("matchup").textContent = west + "  VS  " + east;
    const bracket = [
      cup[0] || "TIDE · EMBER",
      cup[1] || "NOVA · RUSH",
      cup.length === 2 ? cup.join(" · ") : "WINNERS",
    ];
    ["semi1", "semi2", "decider"].forEach((name, i) => {
      id(name).textContent = steps[i] + " / " + bracket[i];
      id(name).classList.toggle("now", i === cup.length);
    });
    screen("ready");
  }
  function advanceCup() {
    if (cup.length === 2) return home();
    cup.push(callsigns()[final.left > final.right ? 0 : 1]);
    nextPair();
  }

  // Short impact noises, only after opt-in. The timing cue is always visible.
  id("audio").onclick = () => {
    if (!ctx.audio) ctx.audio = new AudioContext();
    const on = id("audio").getAttribute("aria-pressed") !== "true";
    id("audio").setAttribute("aria-pressed", String(on));
    id("waves").setAttribute(
      "d",
      on ? "M17 8q4 4 0 8M20 5q6 7 0 14" : "m17 10 5 5m0-5-5 5",
    );
    if (on) {
      ctx.audio.resume();
      impact("save");
    }
  };
  function impact(event) {
    if (!ctx.audio || id("audio").getAttribute("aria-pressed") !== "true")
      return;
    const a = ctx.audio,
      now = a.currentTime;
    const length = event === "point" ? 0.19 : 0.08,
      start = event === "perfect" ? 880 : event === "save" ? 405 : 160;
    const noise = a.createOscillator(),
      amp = a.createGain();
    noise.type = "triangle";
    noise.frequency.setValueAtTime(start, now);
    noise.frequency.exponentialRampToValueAtTime(65, now + length);
    amp.gain.setValueAtTime(0.22, now);
    amp.gain.exponentialRampToValueAtTime(0.001, now + length);
    noise.connect(amp).connect(a.destination);
    noise.start(now);
    noise.stop(now + length);
  }
  id("expand").hidden = !document.fullscreenEnabled;
  id("expand").onclick = () =>
    document.fullscreenElement
      ? document.exitFullscreen()
      : document.documentElement.requestFullscreen();

  function screen(next) {
    state = next;
    for (const name of ["intro", "gameover", "paused", "ready", "ticket"])
      id(name).hidden = next !== name;
    id("pause").hidden = next !== "play";
    id("tips").hidden = next === "play";
    id("skip").hidden = next !== "replay";
    const [west, east] = callsigns();
    id("westLabel").firstChild.textContent = west;
    id("eastLabel").firstChild.textContent = east;
    id("round").textContent = shared
      ? "POCKET REPLAY"
      : cup
        ? "4P CUP   /   " + ["SEMI 1", "SEMI 2", "FINAL"][cup.length]
        : state === "intro"
          ? "A + L   /   TOUCH"
          : "ROUND " + String(gameNumber).padStart(2, "0");
    id("how").textContent =
      state === "play"
        ? "Tap once in the stripes. A hit in gold adds speed. Esc pauses."
        : "Wait for your side to light up. Swing early and you lose your window.";
    for (const [s, pad] of pads.entries()) {
      pad.disabled = state !== "play" || (s === 1 && game.solo);
      pad.classList.remove("pressed", "live");
    }
    if (next === "ready") until = performance.now() + 60000;
    if (next === "ticket") until = performance.now() + 35000;
    if (next === "gameover") {
      until = performance.now() + 20000;
      id("timeout").textContent = "Lobby in 20 s";
    }
    previous = performance.now();
    spare = 0;
    pending = 0;
  }
  function home() {
    shared = false;
    cup = null;
    game = final = null;
    tail = [];
    edges = new Map();
    screen("intro");
  }
  function start(solo) {
    shared = false;
    gameNumber++;
    game = new wind.Court(
      solo,
      (Date.now() & 0x7ffffffe) | (gameNumber - 1) % 2,
    );
    final = null;
    edges = new Map();
    tail = [];
    screen("play");
  }
  function finish() {
    final = game;
    const [west, east] = callsigns();
    const champion = cup && cup.length === 2;
    id("winner").textContent =
      (game.left > game.right ? west : east) +
      (champion ? " TAKES IT!" : " WINS!");
    id("again").textContent = shared
      ? "PLAY NOW"
      : cup
        ? champion
          ? "NEW CUP"
          : "NEXT MATCH"
        : "REMATCH";
    id("home").textContent = cup ? "EXIT CUP" : "NEXT PAIR";
    const improved = !shared && game.best > best;
    if (improved) {
      best = game.best;
      record.textContent = best;
      try {
        localStorage.setItem("crosswind.best", String(best));
      } catch {
        record.title = "Record available for this session only";
      }
    }
    id("banner").textContent =
      (shared
        ? "SHARED REPLAY"
        : champion
          ? "4P CUP CHAMPION"
          : improved
            ? "NEW RALLY RECORD"
            : "FINAL SCORE") +
      "   /   " +
      game.left +
      " – " +
      game.right;
    const stats = [
      [west + "  /  " + east, game.left + " : " + game.right],
      ["BEST RALLY", game.best],
      ["GUSTS", game.perfect(0) + " : " + game.perfect(1)],
      ["EARLY", game.faults(0) + " : " + game.faults(1)],
    ];
    id("stats").replaceChildren(
      ...stats.map(([label, value]) => {
        const field = document.createElement("span"),
          num = document.createElement("b");
        num.textContent = value;
        field.append(num, label);
        return field;
      }),
    );
    id("replay").hidden = !game.best;
    const ticket = Ticket.encode(game, edges);
    link =
      ticket && location.protocol.startsWith("http")
        ? location.origin + location.pathname + "#" + ticket
        : "";
    id("share").hidden = !link;
    screen("gameover");
  }
  function replay() {
    game = new wind.Court(final.solo, final.seed);
    const from = Math.max(final.bestStart, final.bestTick - 720);
    while (game.tick < from) game.advance(edges.get(game.tick) || 0);
    replayEnd = Math.min(final.tick, final.bestTick + 70);
    tail = [];
    screen("replay");
  }
  function skip() {
    game = final;
    tail = [];
    screen("gameover");
  }
  id("home").onclick = id("quit").onclick = home;
  id("share").onclick = () => {
    const qr = qrcode(0, "M");
    qr.addData(link);
    qr.make();
    id("qr").src = qr.createDataURL(6);
    id("copy").hidden = !navigator.clipboard;
    id("copy").textContent = "COPY LINK";
    screen("ticket");
  };
  id("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(link);
      id("copy").textContent = "COPIED!";
    } catch {
      id("copy").textContent = "SCAN INSTEAD";
    }
  };
  id("closeTicket").onclick = () => screen("gameover");
  id("solo").onclick = () => start(true);
  id("duo").onclick = () => start(false);
  id("cup").onclick = () => {
    cup = [];
    nextPair();
  };
  id("cancelCup").onclick = home;
  id("playCup").onclick = () => start(false);
  id("again").onclick = () => {
    if (!cup) return start(final.solo);
    if (cup.length === 2) {
      cup = [];
      nextPair();
    } else advanceCup();
  };
  id("replay").onclick = replay;
  id("pause").onclick = () => screen("paused");
  id("back").onclick = () => screen("play");
  id("skip").onclick = skip;
  function hit(s) {
    if (state !== "play" || pads[s].disabled) return;
    pending |= 1 << s;
    pads[s].classList.add("pressed");
    setTimeout(() => pads[s].classList.remove("pressed"), 85);
  }
  document.addEventListener("keydown", (e) => {
    if (e.repeat || e.metaKey || e.altKey || e.ctrlKey) return;
    if (e.code === "Escape") {
      if (state === "play") screen("paused");
      else if (state === "paused") screen("play");
      else if (state === "replay") skip();
      else if (state === "ticket") screen("gameover");
      else if (state === "gameover" || state === "ready") home();
    }
    if (e.code === "KeyA") hit(0);
    if (e.code === "KeyL") hit(1);
    if (state === "intro" && ["Digit1", "Digit2"].includes(e.code))
      start(e.code === "Digit1");
  });
  for (const [s, pad] of pads.entries()) {
    pad.onpointerdown = (e) => {
      if (e.button === 0) {
        e.preventDefault();
        hit(s);
      }
    };
    pad.onclick = (e) => {
      if (e.detail === 0) hit(s);
    };
  }
  id("sky").onpointerdown = (e) => {
    if (e.button !== 0) return;
    const b = e.target.getBoundingClientRect();
    hit(e.clientX < b.left + b.width / 2 ? 0 : 1);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state === "play") screen("paused");
    previous = performance.now();
  });
  function frame(ms) {
    const preview = state === "replay";
    if (state === "play" || preview) {
      spare +=
        (Math.max(0, Math.min(100, ms - previous)) * (preview ? 60 : 120)) /
        1000;
      while (spare >= 1) {
        spare--;
        const mask = preview ? edges.get(game.tick) || 0 : pending;
        pending = 0;
        const before = game.eventTick;
        const actionable =
          !preview &&
          mask &&
          game.countdown === 0 &&
          (!game.solo || game.receiver === 0) &&
          mask & (1 << game.receiver) &&
          game.delay(game.receiver) === 0;
        if (actionable) edges.set(game.tick, mask);
        game.advance(mask);
        if (!game.countdown) {
          if (game.tick % 2 === 0) tail.push([game.x, game.y, game.receiver]);
          if (tail.length > 12) tail.shift();
        } else tail = [];
        if (game.eventTick !== before) {
          if (["point", "perfect", "save"].includes(game.event))
            impact(game.event);
        }
        if (preview && game.tick >= replayEnd) {
          skip();
          break;
        }
        if (game.over) {
          finish();
          break;
        }
      }
    } else if (state === "ticket") {
      id("qrTime").textContent =
        "Back to score in " +
        Math.max(0, Math.ceil((until - ms) / 1000)) +
        " s";
      if (ms >= until) screen("gameover");
    } else if (state === "ready" && ms >= until) {
      home();
    } else if (state === "gameover") {
      id("timeout").textContent =
        (cup && cup.length < 2 ? "Next match in " : "Lobby in ") +
        Math.max(0, Math.ceil((until - ms) / 1000)) +
        " s";
      if (ms >= until) {
        if (cup) advanceCup();
        else home();
      }
    }
    for (const [s, pad] of pads.entries()) {
      const live =
        state === "play" &&
        game.receiver === s &&
        game.inZone &&
        !game.delay(s);
      pad.classList.toggle("live", live);
      const hint = s ? id("rightHint") : id("leftHint");
      const label =
        s && game?.solo
          ? "Training rival"
          : live
            ? "Hit now!"
            : state === "play" && game.delay(s)
              ? "Early!"
              : state === "play"
                ? "Watch the stripes"
                : "Tap to strike";
      if (hint.textContent !== label) hint.textContent = label;
    }
    paint(game, ms / 1000, state === "replay", tail);
    previous = ms;
    requestAnimationFrame(frame);
  }
  function loadRally() {
    if (!location.hash.startsWith("#r1.")) return;
    home();
    const saved = Ticket.decode(location.hash.slice(1));
    history.replaceState(null, "", location.pathname + location.search);
    if (saved) {
      shared = true;
      game = saved.game;
      edges = saved.edges;
      finish();
      replay();
    } else
      id("how").textContent =
        "That replay is incomplete. Start a fresh duel here.";
  }
  home();
  loadRally();
  addEventListener("hashchange", loadRally);
  requestAnimationFrame(frame);
})();
