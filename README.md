# SUNFALL • Rapids

[Play in your browser](https://jasonmichalas.github.io/sunfall-rapids/) · [Production prompt](PROMPT.md) · [Download the offline game](https://github.com/JasonMichalas/sunfall-rapids/releases/download/v1.0.0/Sunfall-Rapids.zip)

Race through a forest, over a waterfall and into the dunes. Clear six fallen trees and beat your best time. A crash costs time while the kayak rebuilds upstream.

Press **Enter** to launch, **A/D** to steer and **Space** to jump. On mobile, tap to launch and drag to steer.

## Offline play

Unzip the game. Open index.html directly in a modern browser with WebGL 2 and hardware acceleration. Internet access is unnecessary. The first launch decodes the embedded textures and constructs the river. Choose landscape orientation on a phone.

## Paddling

Press Enter or tap. The current carries you forward. Steer between the rocks and find the three gold tickets floating above the water. A dark patch of river can hide a train. The station has a sheltered line to the left of the gravel bar and a narrower line on the right.

| Input | Action |
| --- | --- |
| A / D or left / right | Steer |
| W or up | Paddle faster |
| Shift | Sprint |
| S or down | Slow down |
| Space | Jump over a fallen tree. |
| Q / E | Brace left or right to push off a rock |
| C | Cycle chase, offset and wide cameras |
| M | Toggle audio |
| P / R | Pause or resume / restart |
| Touch | Drag horizontally to steer. Use the lower buttons to brace, lift and pause. |

A head-on impact breaks the paddler and kayak into hundreds of colored cubes. After 1.48 seconds you regain control eight meters upstream. Bracing helps on glancing bank impacts. Steer clear of the large rock outcrops. The 526 m race has six fallen trees. Tap Space or the touch jump button just before each trunk, about two to three meters away at normal speed. Hitting a trunk breaks the kayak into pixels. The clock keeps running during recovery. Your best finish time is saved locally when browser storage is available. Press R or tap after the finish to race again.

## Building the game

Use Node.js 22 or 24, then run `npm install` and `npm run build`. The resulting index.html is the offline game. The build inlines the Three.js renderer, scans, shaders and soundtrack. Keep the model data, textures and scripts together in the project directory.

The scene uses a seeded layout with 16 m river segments. The surface shader reads a rendered depth texture for refraction and thickness. It samples a separate reflected scene. Wave displacement is shared with the hull animation. Water and kayak handling are visual and arcade approximations. The train rides a scripted path. The game begins in a forest, reaches the lip of a 60 m waterfall after ten seconds at cruising speed, and plunges through clouds to a dune. Stay centered as you land, then steer into sandstone arches and the oasis. A second dune leads to the final airborne crossing. Trees, birds, foam, paddle animation, splashes and carriage geometry are built in code. The rocks, understory and wood incorporate existing scanned assets.

## Film

The minute-long film is an automated continuous pass through the engine using a 120 Hz simulation and two steps per captured frame. Steering and camera cues follow a fixed route. The race clock runs in the background. Only the finish result appears. Press R or tap to retry. The capture uses higher quality shadows and reflections. The film has a separately mixed soundtrack with the same music and added synchronized train, water and bird cues.

To render locally install desktop Chrome with WebGL 2, WebCodecs and H.264 encoding available, Python 3 with NumPy, and FFmpeg with ffprobe. Use a fresh directory with adequate free space. Rendering writes native0.h264 and log.json, replacing any earlier intermediate of those names.

1. Run `npm run build` then `node fast.cjs 0 3600`.
2. Run `python score.py` after the capture completes. It reads the event log, then writes music.wav and river.wav. The included music.mp3 is already ready for the game.
3. Run `python finish.py` to mux the film, make a 720p copy and simulate low-bitrate playback. This preset requires NVIDIA CUDA and NVENC for the small copies. The master mux alone only requires FFmpeg and the input files.
4. To check a specific frame use `node view.cjs 0 120 1260 2800` with frame numbers in ascending order. For basic browser interaction tests run `node test.cjs`.

## Credits

Three.js and bundled utility code are distributed under the MIT license. See Three-LICENSE.txt. The embedded scans and texture sets come from the existing local collection of Poly Haven CC0 assets. Asset identifiers and reference links follow.

- [Bark Brown 02](https://polyhaven.com/a/bark_brown_02)
- [Forest Floor](https://polyhaven.com/a/forest_floor)
- [Moss Wood](https://polyhaven.com/a/moss_wood)
- [Gravelly Sand](https://polyhaven.com/a/gravelly_sand)
- [Rock Face 03](https://polyhaven.com/a/rock_face_03)
- [Rock Moss Set 02](https://polyhaven.com/a/rock_moss_set_02)
- [Fern 02](https://polyhaven.com/a/fern_02)
- [Shrub 03](https://polyhaven.com/a/shrub_03)

[PROMPT.md](PROMPT.md) is the creative brief. It contains aspirational shots and mechanics beyond this release.
