"use strict";
// Tickets are input recordings. Recompute the score, never import a claimed result.
const Ticket = (() => {
  const encodeNumber = (n) => n.toString(36);
  function encode(game, edges) {
    const keys = [...edges].map(([tick, side]) =>
      encodeNumber(4 * tick + side),
    );
    const code = [
      "r1",
      Number(game.solo),
      encodeNumber(game.seed),
      encodeNumber(game.tick),
      ...keys,
    ].join(".");
    return game.over && game.best && code.length <= 540 && game.tick <= 21600
      ? code
      : null;
  }
  function decode(code) {
    if (
      code.length > 540 ||
      !/^r1\.[01]\.[a-z0-9]{1,6}\.[a-z0-9]{1,3}(?:\.[a-z0-9]{1,4})*$/.test(code)
    )
      return null;
    const [, solo, seed, end, ...keys] = code
      .split(".")
      .map((x) => parseInt(x, 36));
    if (seed > 2147483647 || end < 3840 || end > 21600) return null;
    const edges = new Map();
    let prev = -1;
    for (const item of keys) {
      const tick = Math.floor(item / 4),
        mask = item % 4;
      if (tick <= prev || tick >= end || mask === 0) return null;
      edges.set(tick, mask);
      prev = tick;
    }
    const game = new wind.Court(Boolean(solo), seed);
    while (!game.over && game.tick < end)
      game.advance(edges.get(game.tick) || 0);
    return game.over && game.tick === end && game.best ? { game, edges } : null;
  }
  return { encode, decode };
})();
