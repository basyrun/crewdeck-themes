# Crewdeck Themes: guide for agents and contributors

Read this before you change anything here. The full rules are in Crewdeck's own guide,
`../CrewDeck/docs/how-to/make-a-crew-theme.md` (the copy of Crewdeck beside this folder). When this page and that guide
disagree, the guide wins: update this page.

## What this repository is

The collection of Crewdeck Crew themes: animated 3D characters that act out what AI coding agents are doing. Crewdeck
can't install a theme from inside this repository, so **every theme is its own public repository**,
`crewdeck-theme-<name>`, with its files at the top level, and sits here as a **git submodule** at `themes/<name>`, pinned
to one commit. This repository holds only the guide, the template, the table in README.md and those pointers.

- A theme is changed in its own repository (in `themes/<name>`: `git switch main` first, a submodule starts detached),
  committed and pushed there; then this repository commits the new pointer (`git add themes/<name>`). Both steps, or the
  collection points at an old version.
- Never put a theme's files directly in this repository: README.md → "Publish a new theme" turns a folder into a repository
  and a submodule.

## Hard rules

- **A theme is data, never code.** Crewdeck reads only `theme.json`, the `.glb` files and the sounds. Code that makes the
  models goes in `source/`, which Crewdeck never reads.
- **Original characters only.** No known characters, brands, mascots or real people, even renamed. Only models, pictures and
  sounds we made or may share; say where each came from in the theme's README.
- **Crewdeck's folder is read-only.** Run its scripts, read its docs, change nothing in it.
- **Commit, push or publish nothing until the person says so.** Publishing a theme creates a public repository.
- **Names:** folder `themes/<name>`, repository `crewdeck-theme-<name>`; `<name>` is small letters and digits, words joined
  with one `-`. `space-cats` shows as "Space Cats".

## A theme's files

| File | Needed | What |
|---|---|---|
| `theme.json` | yes | `format` (1), `name`, `author`, `licence`, `captain`; optional `helper`, `animations`, `helperAnimations`, `once`, `style`, `view`, `helperView`, `sounds` |
| `captain.glb` | yes | Main agents' character |
| `helper.glb` | no | Subagents' character (without it: a small captain) |
| `README.md`, `LICENSE` | yes, for publishing | A picture, a few words, where everything came from |
| `preview.png` | no | For the README |
| `source/` | no | Blender file or code (three.js + `GLTFExporter`) that makes the `.glb` files |

## The model (.glb)

- Binary glTF, everything in one file, no Draco or meshopt compression, PNG or JPEG pictures.
- Faces +Z, Y up. Size doesn't matter: Crewdeck fits it to the circle.
- Limits per file: 10 MB, 60 000 triangles, 200 000 points, 300 materials, 500 objects, 200 bones, 100 animations,
  8 pictures of at most 2048 × 2048. Many characters are on screen at once, so less is better.
- Crewdeck keeps only objects, triangles, skeletons, animations (position, turn, size, shape keys), materials, PNG/JPEG
  pictures. Lights, cameras, custom properties, lines and points are dropped or refused.
- Material names with special meaning: `StatusColor` (takes the status colour), `TypeColor` (takes the subagent type colour),
  names starting with `NoOutline` (no ink outline: eyes, whiskers, thin lines).
- Every animation has a name. A looping one ends exactly where it began; one that ends in another pose goes in `once`.

## Statuses to animate

- Main agents (`animations`): `thinking`, `running_tool`, `waiting_subagent`, `needs_approval`, `your_turn`, `failed`,
  `unresponsive`, `idle`, `ended`.
- Subagents (`helperAnimations`): `thinking`, `planning`, `typing`, `hammering`, `searching`, `needs_approval`, `completed`,
  `failed`, `stopped`.
- Only `idle` is really needed; a status left out borrows one. Aim for about 5 per status, more for `running_tool`,
  `typing` and `idle`.
- Sounds (optional): `.mp3`, `.ogg` or `.wav`, at most 300 KB, cut off after 5 s, main agents only.

## What makes it good

Characters are small (about 106 px wide for main agents, 60 px for subagents) on a bright status colour, seen for hours.
Crewdeck's own robots are the bar.

- Large head and hands, one clear prop at a time, nothing thin. What leaves the circle is cut off.
- Each status must read as a different black shape (squint test).
- Each animation is a 3–7 s story with one surprise. A slow start, a fast snap, a little too far, back, then a hold.
- Nothing stops at once (ears, tail, hair follow), breathing and blinking never stop, and the face changes with the body.

## Work order (per theme)

1. The character standing still. Show it to the person before animating.
2. One animation per status, so every status can be told apart at the small size.
3. More animations: about 5 per status.

After every step, from Crewdeck's folder:

```bash
node scripts/crew-theme.mjs ../crewdeck-themes/themes/<name>            # must say it is a good Crew theme
node scripts/crew-theme-pictures.mjs ../crewdeck-themes/themes/<name>   # open every picture; no line may start with JUMP
```

For each animation, look at its row of pictures and say in one sentence what happens. If you can't tell, nobody can: make
the movement bigger or simpler. Still pictures don't show everything, so the person watches it in Crewdeck too (robot
button → **From a folder…** → **Show as**).

Keep the table in README.md up to date: the preview (`preview.png` of the theme's repository), the name linked to its repository with the address below it, the description from `theme.json`, and the status. No link to `themes/<name>`: on GitHub a submodule's folder is not found.

## How the five current themes are built

`bytebots`, `cat-cafe`, `cosmic-mission`, `dungeon-guild` and `office-buddies` share one generator: their `source/build.cjs`
are the same script except for the last line (which characters and colours). Each is in its own repository now: change
the shared part in all five, rebuild, check, commit and push each, then commit the five new pointers here in one commit. Each
base animation (`Think`) has variants `Think2`–`Think5`: the same pose with another rhythm and length, plus 2 a double
bounce, 3 looking around, 4 a hop, 5 a sway; a variant of a fall lands on the other side. `theme.json` must list every
animation the script makes, because the script reads its animation names from there. After a change: run
`node source/build.cjs` in each theme, then both checks. `source/list.webp` is the 600 × 400 picture for Crewdeck's list
(at most 60 KB), made from `preview.png` with `cwebp`.

## How the Hero HQ themes are built

`dune-patrol`, `pulse-relay`, `reef-guard`, `star-weavers` and `sunforge` share a second generator: their
`source/build.cjs` are the same except for the palette (first line) and the last line (character number 0 to 4 and the
names). Its animation loop and variants (`Think2`–`Think5` and so on, the tables `waves` and `lengths`) are copied from
the first generator, so a change to the movement goes in both. Same steps after a change: `node source/build.cjs` in each,
both checks, `source/list.webp` from `preview.png` with `cwebp` when the look changes.

## Examples to learn from

Full source in their `source/` folders (three.js, no 3D program):
[Happy Cat](https://github.com/syahmi-the-dev/crewdeck-theme-happy-cat),
[Mad Goose](https://github.com/syahmi-the-dev/crewdeck-theme-mad-goose),
[Smooth Agent](https://github.com/syahmi-the-dev/crewdeck-theme-smooth-agent).
Learn how they are built; make characters of your own.
