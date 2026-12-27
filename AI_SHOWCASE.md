# Can a phone replay a 30-second match without receiving video?

At a booth, people want the highlight and the next pair wants the screen. The hard part was handing over the match without sign-in, file storage or a queue for the same device.

## Separate the court clock from the screen

The game runs one Kotlin class at 120 ticks per second. Canvas draws as often as the device permits. A receiver can defend a ball within 146 court units. The final 40 units create a gust. The browser sends two bits per input edge. The rival uses the same hit function and a seeded reaction budget, so there is no second gameplay implementation to synchronize.

JetBrains Kotlin/JS 2.2.21 compiles the court through an intermediate library into a plain browser module. Its exported class is also loaded in Node for tests. The render loop, the CPU, and a phone following the link all query the same rules. A key test checks every tick of a replay against the original positions, players, clock and rally count.

## What review changed

IntelliJ IDEA Community 2024.3.6 formatted the Kotlin file using its command-line formatter. Its inspections surfaced a long list of properties with no consumers visible from Kotlin. An inspection pass also reported an indexing error. I treated these as leads and checked each relevant name against the JS consumers. The renderer needs `inZone`, and playback needs `bestTick`. Only the engine should mutate the flight, so I made `tap` and `serveTick` private and removed an unused timestamp. The [inspection profile](evidence/Inspections.xml) and [shared IDE test configuration](.run/Game%20rules.run.xml) are in the repository.

Codex helped implement the physics, HTML controls, original canvas art, and tests. The first cross-device test uncovered a real bug. Opening a second highlight in a tab that already had the game changed the fragment without reloading the document. The original handler ran only at startup. The fix listens for fragment changes and validates the tape before simulating it. The regression test follows a valid game with a malformed link in the same tab.

## Result

In the recorded automated check, a 122-character local URL restored an 11-hit rally and a 10–0 result in a separate mobile browser context. No device was asked to trust a score supplied by the other. The test also checked that importing a spectacular rally leaves the next booth’s record alone.

The match footage uses automated button presses to show the mechanics. The demo runs at normal speed except for the game's own labeled replay. It makes no claim about a human player's reflexes or actual event attendance.
