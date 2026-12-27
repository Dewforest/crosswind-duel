# Crosswind

**One button per player. Thirty seconds on the clock. Take your best rally home.**

[Play the game](https://dewforest.github.io/crosswind-duel/) · [Watch the 84-second narrated demo](https://dewforest.github.io/crosswind-duel/watch/) · [Narrated video on YouTube](https://www.youtube.com/watch?v=-oP4E6GpnqU) · [How we built it](AI_SHOWCASE.md) · [Playtest results](evidence/session.txt)

The [narrated MP4](watch/Crosswind-narrated.mp4) uses AI-generated English speech over live gameplay. Download the [matching captions](watch/Crosswind-narrated.en.srt) or the [original silent recording](Crosswind.mp4).

[![Crosswind on a laptop at the booth](evidence/lobby.png)](https://dewforest.github.io/crosswind-duel/)

## On the show floor

1. Open the link and use the full-screen control. Sound effects start off. No online accounts, camera or downloaded game client.
2. Choose a CPU opponent, two players or a four-person cup. Keyboard shortcuts **1** and **2** launch solo and two-player duels. **Esc** pauses. On touch screens the two large pads and the two halves of the court work.
3. West taps **A** and East taps **L** as the ball crosses their own striped band. A gold hit adds speed. An early swing locks the paddle for 317 ms. The clock runs for 30 seconds after the two-second count-in. A tie goes to the next point.
4. In a cup, give the first pair the TIDE and EMBER callsigns. NOVA and RUSH play next. The two winners play the final. The display announces who gets which side before every handoff.
5. At the result, choose **Replay** for a half-speed highlight, or **Take it home** and scan the code on another device. The score screen advances after 20 idle seconds. A waiting cup returns to the lobby after a minute.

![A player hits the ball back across the floating arena](evidence/rally.png)

## What travels in a replay

[Open the rally in the demo](https://dewforest.github.io/crosswind-duel/#r1.0.ffsngi.2yo.yx.1qx.226.2cp.2mi.2vl.34i.3d5.3l6.3sp.4h9.5ap.5gu.5lu.5w9.662.6x6.78h.7j2.8au.8m1.8wi.969.9xd.a8m.aj1.bat). The public recording uses scripted keys and the normal game clock. The QR opens a second, phone-sized viewport. Both scorecards show 6–2 and a nine-hit rally. [English captions](Crosswind.en.srt)

The link contains a version, opponent mode, seed, stop tick and button edges in its URL fragment. That fragment stays in the browser when it requests the page. The receiving device runs the same Kotlin simulation and computes the score again. The last six seconds leading to the best return play at half speed, followed by up to 70 ticks of follow-through. A shared match cannot set the receiving device's booth record.

The code holds no names, account identifiers or footage. The only saved browser state is the best local rally count. The game validates input order and limits playback to 21,600 ticks. It hides sharing for rounds with zero returns, recordings over 540 characters or over three minutes, and local file URLs. A replay is a souvenir, not evidence for a ranked competition.

## Run

Open `index.html` directly for offline duels and cup play. For cross-device replays use the hosted URL, or serve the files over HTTP with an address reachable by both devices. The following loopback server is for local testing.

```sh
python3 -m http.server 41732 --bind 127.0.0.1
```

Open [the local game](http://127.0.0.1:41732/). The runtime uses no API keys, CDN, hosted database, build step or external game engine.

## Development and testing

The timing and scoring source is [src/Court.kt](src/Court.kt). The checked-in `engine.js` is the compiled Kotlin/JS module. To rebuild, use the [JetBrains Kotlin compiler 2.2.21](https://github.com/JetBrains/kotlin/releases/tag/v2.2.21). Set `KOTLIN_HOME` to the absolute path to its unpacked `kotlinc` folder, with Java available on your PATH. The compiler first produces a Kotlin library, then emits dead-code-eliminated JavaScript.

```sh
./build.sh
node --test test/court.test.cjs
```

The nine dependency-free engine tests cover scoring, a tied clock, the solo rival, replay identity and 256 seeded games. For a browser test, keep the server running in one terminal and run the following in another.

```sh
npm ci --ignore-scripts
npx playwright install chromium
npm run test:browser
```

The browser test advances a virtual frame clock, exercises both keyboard and touch, plays a complete cup, decodes the visible symbol with jsQR, and loads the decoded URL on a fresh phone-sized browser. [Results](evidence/session.txt) and [championship screen](evidence/cup.png) are included. Real device performance and throughput at a live booth are unmeasured.

## Credits and rights

Dewforest created the original rules, gliders, court, lettering layout, sound effects and code with Codex assistance. All scene geometry is drawn live. No game footage or artwork from another title is used. The build uses IntelliJ IDEA Community Edition and JetBrains Kotlin/JS. The original source is under the [MIT license](LICENSE). Generated runtime portions from Kotlin retain their [Apache 2.0 terms](vendor/kotlin-license.txt) and [notice](vendor/kotlin-notice.txt). The vendored [QR Code Generator 2.0.4](https://github.com/kazuhikoarase/qrcode-generator) by Kazuhiko Arase has its [own MIT license](vendor/qrcode-license.txt).
