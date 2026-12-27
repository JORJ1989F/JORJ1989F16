# Amberdeep Beta: how complete is it?

Produced by Jack Orville Rose Jr. Checked on 2026-12-27 in a headless browser with software graphics (no graphics card).

## Level reached: 2, Playable

Start to finish works and matches the first version exactly, but some items could only be checked by robot or not at all (real phones, real controllers, real graphics cards, listening), so it is not yet level 3.

## Evidence

- **The whole expedition, by robot:** all 35 mazes, the 3 bonus stages and the victory lap were played on the first version and on the Beta with the same robot. The two runs match line for line: same results, times and scores, ending at 329,160 points with 35 maze stars. No console errors on either. (`source/tools/robot-run-beta.txt`)
- **Pictures:** before and after pictures of all five places, the title, every settings tab, the sound test, the controller test and the graphics choice at desktop, phone upright and phone sideways.
- **Graphics choice, by script:** nothing large downloads before the choice; Medium starts at Medium; the choice is focused on the next visit; Quick loads the half-size soil photographs; Don't ask again skips the screen next time; a start that never reached the game preselects Quick with a note.
- **Saves:** the Beta uses its own names and copies the first version's saves once, leaving them in place.

## Score by group

| Group | Verified | Built, not proven | Can't test | Total | Verified |
| --- | --- | --- | --- | --- | --- |
| Maps (35 mazes, 3 bonus, lap) | 39 | 0 | 0 | 39 | 100% |
| Story scenes (11) | 0 | 11 | 0 | 11 | 0% (skipped by the robot run; unchanged code) |
| Cast (Hob, Posy, 6 moles) | 8 | 0 | 0 | 8 | 100% |
| Rules and numbers | 1 (robot match) | 0 | 0 | 1 | 100% |
| Graphics settings (33) | 6 | 27 | 0 | 33 | 18% |
| Sound settings (24) | 0 | 24 | 0 | 24 | 0% (can't hear output here) |
| Graphics choice (Part A checks) | 5 | 0 | 0 | 5 | 100% |
| Menus and screens | 9 | 3 | 0 | 12 | 75% |
| Controller | 0 | 2 | 2 | 4 | 0% |
| iPhone and iPad | 1 (layout) | 1 | 2 | 4 | 25% |

## Failed gates

None of the gates found a fault: every maze finishes, no crash or stuck state, no console errors, no missing files, numbers match. The gates that need real hardware are not proven.

## Not verified

- Frame rate: there is no graphics card here, so no frame rate was measured. Pictures were rendered with SwiftShader.
- Sound: the new soundtrack was measured (about -15 to -17 LUFS, peaks under -3 dBFS) but nobody has listened to it.
- Controllers, iPhone and iPad: only simulated sizes; no real devices.

## Check it yourself in five minutes

1. Open the game, pick 4K Ultra, then play the first maze for a minute.
2. Settings, Sound: switch Soundtrack between New and Classic while a maze plays.
3. Settings, Mixer: Sound test. Judge the five place tunes with all three layers first.
4. With a controller: Settings, Controls, Controller test, then play a maze with the pad alone.
5. On a phone: pick Quick, play a maze upright and sideways.

## Next three things

1. Listen to the new soundtrack and adjust any tune that wears thin.
2. Measure the frame rate on a real laptop at Medium and on a phone at Quick.
3. Play the story scenes through once with the Beta light.
