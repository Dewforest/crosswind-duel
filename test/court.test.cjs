const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const { Court } = vm.runInNewContext(
  fs.readFileSync(require.resolve("../engine.js"), "utf8") + "\nwind",
);
function playUntil(g, stop, input = () => 0) {
  for (let k = 0; k < 5800; k++) {
    if (stop(g)) return;
    g.advance(input(g));
  }
  assert.fail("condition not reached");
}
test("opening countdown rejects all input", () => {
  const g = new Court(false, 2);
  playUntil(
    g,
    (g) => g.countdown === 0,
    () => 3,
  );
  assert.deepEqual(
    [g.tick, g.timeLeft, g.left, g.right, g.rally, g.faults(0)],
    [240, 3600, 0, 0, 0, 0],
  );
});
test("only the receiving side can return the ball", () => {
  const g = new Court(false, 0);
  playUntil(g, (g) => g.inZone);
  g.advance(2);
  assert.equal(g.rally, 0);
  g.advance(3);
  assert.deepEqual([g.rally, g.saves(0), g.saves(1), g.receiver], [1, 1, 0, 1]);
});
test("an early press loses the next window and only one point is awarded", () => {
  const g = new Court(false, 0);
  playUntil(g, (g) => !g.countdown && g.distance < 151);
  g.advance(1);
  assert.ok(g.delay(0) > 0);
  playUntil(
    g,
    (g) => g.right === 1,
    () => 1,
  );
  assert.equal(g.saves(0), 0);
  assert.equal(g.faults(0), 1);
  assert.equal(g.countdown, 87);
  playUntil(
    g,
    (g) => !g.countdown,
    () => 3,
  );
  assert.deepEqual([g.left, g.right, g.receiver], [0, 1, 1]);
});
test("gold hit gives the recipient a 210 unit speed boost to defend", () => {
  const firstHit = (gold) => {
    const g = new Court(false, 4);
    playUntil(g, (g) => (gold ? g.perfectZone : g.inZone));
    g.advance(1);
    return g;
  };
  const a = firstHit(false),
    b = firstHit(true);
  assert.equal(b.speed - a.speed, 210);
  assert.deepEqual([a.perfect(0), b.perfect(0)], [0, 1]);
});
test("no tie at full time, overtime is decided by the very next miss", () => {
  const g = new Court(false, 7);
  playUntil(
    g,
    (g) => !g.timeLeft,
    (g) => (g.perfectZone ? 1 << g.receiver : 0),
  );
  assert.ok(g.instantDeath && !g.over && g.best > 25);
  assert.equal(g.speed, 1510);
  playUntil(g, (g) => g.over);
  assert.equal(g.left + g.right, 1);
  const tick = g.tick;
  g.advance(3);
  assert.equal(g.tick, tick);
});
test("a lead ends the match at 30 s, irrespective of ball location", () => {
  const g = new Court(false, 1);
  playUntil(
    g,
    (g) => g.over,
    (g) => (g.receiver === 0 && g.inZone ? 1 : 0),
  );
  assert.ok(g.left > 0 && !g.right);
  assert.equal(g.tick, 3840);
});
test("east input never interferes with solo play", () => {
  const a = new Court(true, 1),
    b = new Court(true, 1);
  for (let tick = 0; tick < 4100; tick++) {
    a.advance(0);
    b.advance(2);
    assert.deepEqual([a.x, a.y, a.left, a.right], [b.x, b.y, b.left, b.right]);
  }
});
test("an input log reproduces the full trajectory and highlight after restart", () => {
  for (const solo of [true, false]) {
    const g = new Court(solo, 928),
      replay = new Court(solo, g.seed),
      inputs = [],
      history = [];
    playUntil(
      g,
      (g) => g.over,
      (g) => {
        const edge = g.inZone && g.rally < 5 ? 1 << g.receiver : 0;
        history.push([g.x, g.y, g.best, g.rally, g.receiver, g.timeLeft]);
        inputs.push(edge);
        return edge;
      },
    );
    for (let i = 0; i < inputs.length; i++) {
      assert.deepEqual(
        [
          replay.x,
          replay.y,
          replay.best,
          replay.rally,
          replay.receiver,
          replay.timeLeft,
        ],
        history[i],
      );
      replay.advance(inputs[i]);
    }
    assert.deepEqual(
      [replay.left, replay.right, replay.bestTick, replay.bestStart],
      [g.left, g.right, g.bestTick, g.bestStart],
    );
    assert.ok(replay.best > 0 && replay.bestTick >= replay.bestStart);
    assert.ok(replay.over);
  }
});
test("every ball remains visible and crosses the scoring window, both modes and 256 seeds", () => {
  for (let seed = 0; seed < 256; seed++) {
    const game = new Court(Boolean(seed & 2), seed);
    let window = false;
    for (let i = 0; i < 4200 && !game.over; i++) {
      assert.ok(game.x > 130 && game.x < 1070 && game.y > 78 && game.y < 442);
      if (game.inZone) window = true;
      const point = game.left + game.right,
        side = game.receiver;
      game.advance(
        game.perfectZone && game.rally < 12 && game.tick < 3600
          ? 1 << game.receiver
          : 0,
      );
      if (game.left + game.right > point) {
        assert.ok(window);
        assert.equal(game.left + game.right, point + 1);
      }
      if (game.receiver !== side || game.countdown) window = false;
    }
    assert.ok(game.over && game.left !== game.right);
  }
});
