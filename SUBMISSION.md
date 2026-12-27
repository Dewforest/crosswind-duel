# Crosswind — One button each. Take the rally home.

**Category 3 · Event Mini Game**

[Live build](https://dewforest.github.io/crosswind-duel/) · [Narrated video on YouTube](https://www.youtube.com/watch?v=thfWzFWm6rE) · [Narrated gameplay and transcript](https://dewforest.github.io/crosswind-duel/watch/) · [Rebuild the filmed rally](https://dewforest.github.io/crosswind-duel/#r1.0.ffsngi.2yo.yx.1qx.226.2cp.2mi.2vl.34i.3d5.3l6.3sp.4h9.5ap.5gu.5lu.5w9.662.6x6.78h.7j2.8au.8m1.8wi.969.9xd.a8m.aj1.bat) · [Source and MIT license](https://github.com/Dewforest/crosswind-duel) · [How we used JetBrains tools](https://github.com/Dewforest/crosswind-duel/blob/main/AI_SHOWCASE.md)

## Inspiration

The line at an esports booth moves faster if the person watching can learn the controls before taking a turn. We designed a duel that spectators can read from across the aisle. The ball enters a stripe, the paddle flashes and a single key sends it back.

## What it does

Play solo, challenge the person beside you or run a four-person cup. West plays A, East plays L. Tapping inside the final gold strip sends back a faster ball. An early swing locks the paddle just long enough to punish guessing. A tied clock turns into sudden death.

The end screen gives players a way to carry their best rally away while the next pair takes the controls. Scan a code and a phone reconstructs the match from its button presses. There is no account or video upload.

## How we built it

JetBrains Kotlin/JS compiles the 120 Hz simulation that powers the live court, the training opponent and the phone replay. IntelliJ IDEA Community's formatter and inspections helped refine its public surface. All flying machines, wind, clouds and particle effects are drawn in Canvas. The whole runtime is static and can run on a laptop without venue Wi-Fi. Opening a replay on a new device requires access to the hosted page.

## What surprised us

Sharing just the controls forced us to make the timing precise. A QR test also exposed a bug when opening a second link in the same tab. We now test both cases. A separate validator decodes the generated symbol, and the receiving phone-sized browser must produce the original result without adding it to its own record.

## Try it

Choose **2 Players**, let the first ball reach the left stripes and press **A**. Return it with **L**. After the final whistle, choose **Take it home**, then try a cup. Tests include 256 starting seeds and a complete tournament. The gameplay is recorded in real time with scripted input for repeatability. The narrated edition uses AI-generated English speech. Codex assisted with code, tests, art and writing.
