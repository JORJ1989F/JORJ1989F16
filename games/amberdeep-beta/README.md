# Amberdeep Beta

A realistic 3D digging arcade game. Produced by Jack Orville Rose Jr

Hob Tarn, a plush badger surveyor, wants to see the amber lake in his grandpa's drawing. Six blind plush moles are in the way. They hunt by sound, so noise is your best tool: dig up under a stone, hold it on your helmet, thump the ground, and step aside when company comes.

This is the Beta (version 0.9) of [Amberdeep](https://jorj1989f.github.io/JORJ1989F03/games/amberdeep/). It is the whole game, with the same 35 mazes, rules, story and numbers, plus:

- **A graphics choice before loading:** Quick, Medium, High, 4K Ultra or Auto, each with a picture and its download size. Quick downloads half-size soil photographs.
- **New light:** a fill light and a rim light that give the plush cast shape, a warm pool from Hob's helmet lamp, contact shadows under everyone, deeper tunnel shade, soft shadow edges and sharpening on High and 4K Ultra.
- **The lantern band:** a new soundtrack of banjo, accordion, tuba, glockenspiel, kalimba, low whistle and frame drum. The first soundtrack stays in Settings as Classic.
- **Fuller settings:** 33 graphics settings and 24 sound settings on six tabs, a sound test and a controller test.
- **Its own saves:** on first start it copies your Amberdeep progress in once and leaves the old saves alone.

| | Keys | Controller | Touch |
| --- | --- | --- | --- |
| Walk and dig | Arrows or WASD | Stick or D-pad | Swipe |
| Pump a mole, or thump | Space | A | Big button |
| Restart the maze | R | | Pause menu |
| Pause | Esc | Menu | II, or Back |
| Settings tabs | Q and E | LB and RB | Tap a tab |

## Files

- `index.html`, `assets/`, `tex/`, `audio/`, `ui/`, `lib/`: the built game. It loads nothing from other servers.
- `source/`: the code. `src/data/` holds every number, maze and scene. `tools/beta-build.sh` builds the Beta; `tools/bake_beta_music.py` makes the new soundtrack.
- `REMASTER.md` and `COMPLETENESS.md`: what changed and how complete it is.
- `LICENSES.txt`: credits and licenses.

## Building it

```
cd source
npm install
sh tools/beta-build.sh
```

Produced by Jack Orville Rose Jr
