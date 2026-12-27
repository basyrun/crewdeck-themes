# Crewdeck Themes

**Give every coding session a personality.**

A community-driven collection of animated character themes for [Crewdeck](https://github.com/syahmi-the-dev/Crewdeck).
Turn your AI coding sessions into robots, astronauts, cats, adventurers and more.

## How this repository works

Crewdeck installs a theme from a GitHub repository named **`crewdeck-theme-<name>`** with `theme.json` at its top
level. It can't install from a folder inside this repository. So:

- **Here** is where themes are made: one folder per theme under `themes/`, with its source and notes.
- **Each finished theme is published to its own repository**, `crewdeck-theme-<name>`. That's the address people install,
  and the one that goes in Crewdeck's theme list.

```
crewdeck-themes/
  README.md          this page
  CLAUDE.md          the rules, for people and for AI agents working here
  themes/
    _template/       copy this to start a theme
    <name>/          one theme = what becomes crewdeck-theme-<name>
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
| ByteBots | [themes/bytebots](themes/bytebots) | checked | — (to be `basyrun/crewdeck-theme-bytebots`) |
| Cat Café | [themes/cat-cafe](themes/cat-cafe) | checked | — (to be `basyrun/crewdeck-theme-cat-cafe`) |
| Cosmic Mission | [themes/cosmic-mission](themes/cosmic-mission) | checked | — (to be `basyrun/crewdeck-theme-cosmic-mission`) |
| Dungeon Guild | [themes/dungeon-guild](themes/dungeon-guild) | checked | — (to be `basyrun/crewdeck-theme-dungeon-guild`) |
| Office Buddies | [themes/office-buddies](themes/office-buddies) | checked | — (to be `basyrun/crewdeck-theme-office-buddies`) |

Status values: `idea` → `modelling` → `animating` → `checked` → `published` → `in list` (in Crewdeck's `crew-themes.json`).
`checked` = Crewdeck's `crew-theme.mjs` says it is a good Crew theme and `crew-theme-pictures.mjs` finds no jumps; it still needs a look in Crewdeck itself (**From a folder…** → **Show as**).

## Add a theme

You need a copy of Crewdeck beside this folder (`git clone`, then `npm ci` in it). Its guide is the source of truth:
[docs/how-to/make-a-crew-theme.md](https://github.com/syahmi-the-dev/Crewdeck/blob/main/docs/how-to/make-a-crew-theme.md).

1. Copy `themes/_template` to `themes/<name>`. The name uses small letters, digits and single `-`, for example `space-cats`,
   which shows as "Space Cats".
2. Fill in `theme.json` and the README, and choose a licence.
3. Build the character in `source/` and export `captain.glb` (and `helper.glb` if you want one).
4. Check it from Crewdeck's folder:

   ```bash
   node scripts/crew-theme.mjs ../crewdeck-themes/themes/<name>            # must say it is a good Crew theme
   node scripts/crew-theme-pictures.mjs ../crewdeck-themes/themes/<name>   # stills of every animation; no line may start with JUMP
   ```

5. Watch it in Crewdeck: the robot button in the top bar → **From a folder…**, then **Show as** for every status.
6. Add a row to the table above.

## Publish a theme

From this repository, with the theme's history:

```bash
git subtree split --prefix themes/<name> -b publish-<name>      # the theme's folder as its own history
gh repo create <owner>/crewdeck-theme-<name> --public           # first time only
git remote add theme-<name> https://github.com/<owner>/crewdeck-theme-<name>.git   # first time only
git push theme-<name> publish-<name>:main
```

Then add the GitHub topic `crewdeck-theme` to the new repository. To get it into Crewdeck's built-in list, open a pull
request on Crewdeck that adds the theme to `crew-themes.json` (with the full 40-character commit) and a picture at
`public/crew-themes/<owner>--crewdeck-theme-<name>.webp` (600 × 400, at most 60 KB; each theme keeps a ready one in
`source/list.webp`). See section 6 of the guide.
