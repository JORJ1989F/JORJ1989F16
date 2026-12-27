# Amberdeep Beta: remaster notes

Produced by Jack Orville Rose Jr

## What the Beta starts from

Amberdeep (JORJ1989F03, `games/amberdeep/`) is already a full 3D three.js game with a plush cast, photographed soils and its own soundtrack. No earlier `-4k`, `-remastered` or `-beta` version exists. So the Beta keeps every map, model and number as it is, and upgrades the light, the picture, the sound, the menus and the start-up. The original folder is untouched.

## Maps: 50 in all

- **5 places, 35 mazes:** Garden Topsoil (g1 to g7, 0 m), Clay Beds (c1 to c7, 40 m), Fossil Shelf (f1 to f7, 90 m), Amber Vein (a1 to a7, 150 m), Hot Rock (h1 to h7, 220 m).
- **3 bonus stages:** Posy Digs In, Amber Rink, Cinder Picnic. **1 victory lap.**
- **11 wordless scenes:** intro, nap, theft, tea, torn, bone, cold, warm, dark, guide, lake.
- Day, night and storm loops of the expedition, Endless Dig, One lantern, the maze editor.

## Cast (all plush already; no humans anywhere)

| Who | What | Habit |
| --- | --- | --- |
| Hob Tarn | plush badger surveyor, the player | 8 outfits |
| Posy | plush hedgehog helper | bonus stages |
| Nettle | plush mole | runs straight at the last sound |
| Bramble | plush mole | runs to where you will be |
| Truffle | plush mole | guards one patch |
| Pip | plush mole | wanders, sprints at loud noises |
| Cinder | plush mole | walks in your steps, five seconds late |
| Old Burdock | plush mole | digs straight at you |

## Rules and numbers

Unchanged. Every number lives in `source/src/data/rules.js`. The robot plays the same mazes to the same scores and times as on the first version (see COMPLETENESS.md).

## Look

Same art direction: real soil photographs, plush fabric and fur, a warm lantern-lit world underground and a garden on top. The Beta adds:

- **Fill light** from the opposite side to the sun, tinted by each place's sky, so the plush cast has shape on both sides.
- **Rim light** from behind, so Hob and the moles separate from the soil.
- **Hob's helmet lamp** makes a warm pool of light around him in daylight too (it already lit the dark mazes).
- **Contact shadows** under Hob, Posy and every mole.
- **Ambient occlusion setting** that deepens tunnel corners and lips (Off, Contact, Normal, Deep).
- **Soft shadow edges** on High and 4K Ultra, **sharpening** on High and 4K Ultra, **8x smoothing** on 4K Ultra.
- **High visibility** edges around Hob, the moles and the stones (off by default).

Darkness that is part of the game is kept: the fill and rim lights are off in the lantern-dark mazes and halved at night.

### Light plan

| Place | Time and weather | Key light | Fill | Local lights | Fog | Focus |
| --- | --- | --- | --- | --- | --- | --- |
| Garden Topsoil | morning sun | warm sun from the upper right | sky blue, from the left | Hob's lamp, corner lamps, samples | light warm haze | Hob and the samples |
| Clay Beds | late afternoon | low orange sun | warm clay bounce | Hob's lamp, kiln glow | dusty | Hob, stones over tunnels |
| Fossil Shelf | overcast | cool grey sky | blue-grey | Hob's lamp, samples | cool haze | moles against pale bone |
| Amber Vein | glow from inside the amber | amber glow | soft gold | samples and amber light | thin | the gold samples |
| Hot Rock | magma below | hot red from beneath | ash grey | magma cracks, steam | thick warm haze | dangers: magma and vents |

Night and storm loops follow the first version's colours, with lightning softened by the Flash softening setting.

## Menus

Style: the first version's own soil-slab menus, which suit the game (each row is a slab of a soil from the game). The Beta adds a graphics choice screen in the same amber-and-earth style, settings on six tabs (Display, Detail, Sound, Mixer, Controls, Access), a sound test, a controller test, a BETA tag on the logo and the version on the title screen. Square edges everywhere.

## Graphics settings (33)

| Tab | Settings |
| --- | --- |
| Display | Graphics level (Auto, Quick, Medium, High, 4K Ultra, shows Custom), Resolution, Automatic resolution, Frame rate limit, Show frame rate, Full screen (or Window on Windows), Anti-aliasing, Brightness, Contrast, Color strength, Darker corners, Film grain, Sharpening |
| Detail | Texture detail, Texture sharpness at angles, Fur and model detail, Soil detail, View distance, Grass and clutter, Fog and haze, Particles, Weather, Shadows, Soft shadow edges, Ambient occlusion, Reflections, Glow |
| Access | Color vision, High visibility, Close camera, Screen shake, Flash softening, Gentle effects |

Plus Ask at start, which brings the graphics question back. Settings marked Level follow the graphics level until changed by hand. On iPhone, where full screen is not offered, 32 remain.

## Sound settings (24)

| Tab | Settings |
| --- | --- |
| Sound | Master, Music, Effects, Surroundings, Menus, Footsteps, Warnings, Digging, Mute all, Mute when in the background, Soundtrack (New or Classic), Music follows the danger, Music while paused, Music crossfade, Last lantern alarm |
| Mixer | Mono, Stereo width, Balance, Night mode, Bass, Treble, Cave echo |
| Access | Sound captions, On-screen sound cues |

## Sound direction

The lantern band: a small underground band of banjo, accordion, tuba, glockenspiel, kalimba, low whistle, bowed strings, brushed snare, frame drum and toms, all computed by `source/tools/bake_beta_music.py`. Each place has its own instruments: banjo and whistle in the garden, kalimba and accordion in the clay, bowed strings among the bones, bells inside the amber, driving tuba and toms near the magma. Every tune keeps the first soundtrack's tempo and its calm, tense and danger layers, so it still follows the moles; the place loops now run 24 bars instead of 16. Loudness measured with ffmpeg: about -15 to -17 LUFS, peaks under -3 dBFS. The sounds are the first version's.

## Saves

Own names (`amberdeep-beta.`). On first start the Beta copies the first version's settings, field books, scores and ghosts in once, and leaves the old saves as they are.

## Not done in this Beta

- The maps' geometry, models and textures are the first version's: they were already 3D and detailed, so the Beta did not rebuild them.
- No new touch layout or library phone deck: the game's own touch controls and the library's GameKit are the first version's.
