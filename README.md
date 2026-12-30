# Crewdeck Themes

**Give every coding session a personality.**

A community-driven collection of animated character themes for [Crewdeck](https://github.com/syahmi-the-dev/Crewdeck).
Turn your AI coding sessions into robots, astronauts, cats, adventurers and more.

## How this repository works

Crewdeck installs a theme from a GitHub repository named **`crewdeck-theme-<name>`** with `theme.json` at its top
level. It can't install from a folder inside this repository. So:

- **Each theme is its own repository**, `crewdeck-theme-<name>`. That's the address people install, and the one that goes
  in Crewdeck's theme list.
- **This repository collects them**: each theme is a git submodule under `themes/<name>`, pinned to one commit, beside
  the guide and the template.

Clone it with the themes:

```bash
git clone --recurse-submodules https://github.com/basyrun/crewdeck-themes.git
# already cloned without them: git submodule update --init
```

```
crewdeck-themes/
  README.md          this page
  CLAUDE.md          the rules, for people and for AI agents working here
  themes/
    _template/       copy this to start a theme
    <name>/          submodule → the repository crewdeck-theme-<name>
      theme.json       needed
      captain.glb      needed: the main agents' character
      helper.glb       optional: the subagents' character
      README.md        a picture and a few words
      LICENSE
      preview.png      optional, for the README
      source/          the code or Blender file that makes the .glb files (Crewdeck never reads it)
```

## Themes

| Theme | Folder | Status | Published as |
|---|---|---|---|
| ByteBots | [themes/bytebots](themes/bytebots) | published | [basyrun/crewdeck-theme-bytebots](https://github.com/basyrun/crewdeck-theme-bytebots) |
| Cat Café | [themes/cat-cafe](themes/cat-cafe) | published | [basyrun/crewdeck-theme-cat-cafe](https://github.com/basyrun/crewdeck-theme-cat-cafe) |
| Cosmic Mission | [themes/cosmic-mission](themes/cosmic-mission) | published | [basyrun/crewdeck-theme-cosmic-mission](https://github.com/basyrun/crewdeck-theme-cosmic-mission) |
| Dune Patrol | [themes/dune-patrol](themes/dune-patrol) | published | [basyrun/crewdeck-theme-dune-patrol](https://github.com/basyrun/crewdeck-theme-dune-patrol) |
| Dungeon Guild | [themes/dungeon-guild](themes/dungeon-guild) | published | [basyrun/crewdeck-theme-dungeon-guild](https://github.com/basyrun/crewdeck-theme-dungeon-guild) |
| Office Buddies | [themes/office-buddies](themes/office-buddies) | published | [basyrun/crewdeck-theme-office-buddies](https://github.com/basyrun/crewdeck-theme-office-buddies) |
| Pulse Relay | [themes/pulse-relay](themes/pulse-relay) | published | [basyrun/crewdeck-theme-pulse-relay](https://github.com/basyrun/crewdeck-theme-pulse-relay) |
| Reef Guard | [themes/reef-guard](themes/reef-guard) | published | [basyrun/crewdeck-theme-reef-guard](https://github.com/basyrun/crewdeck-theme-reef-guard) |
| Star Weavers | [themes/star-weavers](themes/star-weavers) | published | [basyrun/crewdeck-theme-star-weavers](https://github.com/basyrun/crewdeck-theme-star-weavers) |
| Sunforge | [themes/sunforge](themes/sunforge) | published | [basyrun/crewdeck-theme-sunforge](https://github.com/basyrun/crewdeck-theme-sunforge) |

Status values: `idea` → `modelling` → `animating` → `checked` → `published` → `in list` (in Crewdeck's `crew-themes.json`).
`checked` = Crewdeck's `crew-theme.mjs` says it is a good Crew theme and `crew-theme-pictures.mjs` finds no jumps; it still needs a look in Crewdeck itself (**From a folder…** → **Show as**).

## Add a theme

You need a copy of Crewdeck beside this folder (`git clone`, then `npm ci` in it). Its guide is the source of truth:
[docs/how-to/make-a-crew-theme.md](https://github.com/syahmi-the-dev/Crewdeck/blob/main/docs/how-to/make-a-crew-theme.md).

1. Copy `themes/_template` to `themes/<name>`, outside git's view for now (it becomes its own repository when you publish).
   The name uses small letters, digits and single `-`, for example `space-cats`, which shows as "Space Cats".
2. Fill in `theme.json` and the README, and choose a licence.
3. Build the character in `source/` and export `captain.glb` (and `helper.glb` if you want one).
4. Check it from Crewdeck's folder:

   ```bash
   node scripts/crew-theme.mjs ../crewdeck-themes/themes/<name>            # must say it is a good Crew theme
   node scripts/crew-theme-pictures.mjs ../crewdeck-themes/themes/<name>   # stills of every animation; no line may start with JUMP
   ```

5. Watch it in Crewdeck: the robot button in the top bar → **From a folder…**, then **Show as** for every status.
6. Publish it (below), then add a row to the table above.

Someone else's theme: it already lives in their repository. Open a pull request here that adds it as a submodule
(`git submodule add https://github.com/<owner>/crewdeck-theme-<name> themes/<name>`) and a row in the table.

## Publish a new theme

Make the folder its own repository and put it here as a submodule:

```bash
cd themes/<name>
git init -b main && git add -A && git commit -m "First version"
gh repo create <owner>/crewdeck-theme-<name> --public --source . --push
gh repo edit <owner>/crewdeck-theme-<name> --add-topic crewdeck-theme
cd ../..
rm -rf themes/<name>        # the copy on GitHub is the theme now
git submodule add https://github.com/<owner>/crewdeck-theme-<name> themes/<name>
git commit -m "Add <name>"
```

## Change a theme

A theme is changed in its own repository; this one then moves its pointer to the new commit.

```bash
cd themes/<name>
git switch main             # a submodule starts on a detached commit
# … change, rebuild, check …
git commit -am "…" && git push
cd ../..
git add themes/<name> && git commit -m "<name>: …" && git push
```

`git submodule update --remote` moves every theme here to the newest commit of its repository.

## Into Crewdeck's theme list To get a theme into Crewdeck's built-in list, open a pull request on Crewdeck that adds the theme to `crew-themes.json` (with the full 40-character commit) and a picture at
`public/crew-themes/<owner>--crewdeck-theme-<name>.webp` (600 × 400, at most 60 KB; each theme keeps a ready one in
`source/list.webp`). See section 6 of the guide.
