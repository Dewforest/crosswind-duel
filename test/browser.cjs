const assert = require("node:assert/strict");
const { chromium } = require("playwright");
require("node:fs").mkdirSync("build/screenshots", { recursive: true });
const jsQR = require("jsqr");
(async () => {
  const b = await chromium.launch({ headless: true }),
    errs = [];
  const base = process.argv[2] || "http://127.0.0.1:41732/";
  async function fresh(mobile = false) {
    const p = await b.newPage({
      viewport: mobile
        ? { width: 390, height: 844 }
        : { width: 1440, height: 900 },
      hasTouch: mobile,
    });
    p.on("pageerror", (e) => errs.push(e.message));
    p.on("response", (r) => {
      if (r.status() >= 400) errs.push([r.status(), r.url()]);
    });
    p.setDefaultTimeout(5000);
    await p.addInitScript(() => {
      let cb;
      let now = 0;
      Object.defineProperty(performance, "now", { value: () => now });
      window.requestAnimationFrame = (fn) => {
        cb = fn;
        return 1;
      };
      window.framesFor = (ms, sides = []) => {
        while (ms > 0) {
          for (const [n, s] of ["west", "east"].entries())
            if (
              sides.includes(n) &&
              document.getElementById(s).classList.contains("live")
            ) {
              const key = n ? "KeyL" : "KeyA";
              document.dispatchEvent(
                new KeyboardEvent("keydown", { code: key }),
              );
            }
          const delta = Math.min(50, ms);
          now += delta;
          ms -= delta;
          cb(now);
        }
      };
    });
    return p;
  }
  const p = await fresh();
  await p.goto(base, { timeout: 120000 });
  const advance = (ms, sides = []) =>
    p.evaluate(([ms, sides]) => framesFor(ms, sides), [ms, sides]);
  const click = (id) => p.locator("#" + id).evaluate((el) => el.click());
  const visible = (id) => p.locator("#" + id).isVisible();
  const label = (id) => p.locator("#" + id).innerText();
  await advance(300);
  await p.screenshot({ path: "build/screenshots/lobby.png" });
  await click("duo");
  await advance(2500);
  assert.ok(
    await p.locator("#west").evaluate((b) => b.classList.contains("live")),
  );
  await p.keyboard.press("a");
  await advance(60);
  await p.keyboard.press("Escape");
  assert.ok(await visible("paused"));
  await advance(5000);
  await click("back");
  await advance(7400, [0, 1]);
  await p.screenshot({ path: "build/screenshots/rally.png" });
  await advance(22900, [0]);
  assert.ok(await visible("gameover"));
  console.log("Duel ended", await label("winner"), await label("stats"));
  await p.screenshot({ path: "build/screenshots/score.png" });
  const score = await label("stats");
  await click("replay");
  await advance(3000);
  assert.ok(await visible("skip"));
  await click("skip");
  assert.equal(await label("stats"), score);
  assert.ok(await visible("share"));
  await click("share");
  await advance(50);
  await p.locator("#qr").evaluate((el) => el.decode());
  await p.screenshot({ path: "build/screenshots/pass.png" });
  const qr = await p.locator("#qr").evaluate((el) => {
    const c = document.createElement("canvas");
    c.width = el.naturalWidth;
    c.height = el.naturalHeight;
    const x = c.getContext("2d");
    x.drawImage(el, 0, 0);
    return [
      c.width,
      c.height,
      Array.from(x.getImageData(0, 0, c.width, c.height).data),
    ];
  });
  const link = jsQR(Uint8ClampedArray.from(qr[2]), qr[0], qr[1])?.data;
  assert.ok(link?.startsWith(base + "#r1."));
  console.log("Decoded a replay link of length", link.length);
  const mobile = await fresh(true);
  await mobile.goto(link, { timeout: 120000 });
  await mobile.evaluate(() => framesFor(400));
  assert.ok(await mobile.locator("#skip").isVisible());
  await mobile.evaluate(() => framesFor(14200));
  assert.equal(await mobile.locator("#stats").innerText(), score);
  assert.equal(await mobile.locator("#record").innerText(), "—");
  await mobile.screenshot({ path: "build/screenshots/remote-score.png" });
  await mobile.locator("#home").evaluate((e) => e.click());
  await mobile.evaluate(() => framesFor(300));
  await mobile.screenshot({ path: "build/screenshots/mobile.png" });
  await mobile.locator("#solo").evaluate((e) => e.click());
  await mobile.evaluate(() => framesFor(2500));
  assert.ok(await mobile.locator("#east").isDisabled());
  const bb = await mobile.locator("#west").boundingBox();
  await mobile.touchscreen.tap(bb.x + 6, bb.y + 5);
  await mobile.evaluate(() => framesFor(230));
  assert.ok(
    !(await mobile
      .locator("#west")
      .evaluate((e) => e.classList.contains("live"))),
  );
  await mobile.evaluate(() => framesFor(32200, [0]));
  assert.ok(await mobile.locator("#gameover").isVisible());
  assert.ok(Number(await mobile.locator("#record").innerText()) >= 1);
  console.log("Fired a real touch event and finished solo on mobile");
  await mobile.goto(base + "#r1.0.abc.001.zz", { timeout: 60000 });
  await mobile.evaluate(() => framesFor(130));
  assert.match(await mobile.locator("#how").innerText(), /incomplete/);
  await click("closeTicket");
  await click("home");
  await click("cup");
  await advance(40);
  await p.screenshot({ path: "build/screenshots/cup.png" });
  for (const [n, expected] of [
    "TIDE VS EMBER",
    "NOVA VS RUSH",
    "TIDE VS RUSH",
  ].entries()) {
    assert.equal((await label("matchup")).replace(/\s+/g, " "), expected);
    await click("playCup");
    await advance(32400, [n === 1 ? 1 : 0]);
    assert.ok(await visible("gameover"));
    console.log("Cup", n + 1, await label("winner"));
    if (n < 2) await click("again");
  }
  assert.equal(await label("winner"), "TIDE TAKES IT!");
  assert.match(await label("banner"), /4P CUP CHAMPION/);
  await p.screenshot({ path: "build/screenshots/champion.png" });
  await advance(20200);
  assert.ok(await visible("intro"));
  for (const [width, height] of [
    [320, 780],
    [390, 844],
    [844, 390],
    [1024, 768],
    [1440, 900],
    [1920, 1080],
  ]) {
    await p.setViewportSize({ width, height });
    await advance(100);
    await p.waitForTimeout(80);
    const page = await p.evaluate(() => [
      document.documentElement.scrollWidth,
      document.documentElement.scrollHeight,
      document.querySelector("canvas").getBoundingClientRect().height,
    ]);
    assert.ok(
      page[0] <= width && page[1] <= height + 2,
      JSON.stringify([width, height, page]),
    );
  }
  console.log(
    "6 viewports, timer reset, tampered URL, replay identity, pause and cup progression OK",
  );
  assert.deepEqual(errs, []);
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
