# source/

The code or Blender file that makes `captain.glb` and `helper.glb`. Crewdeck never reads this folder.

Write the files one level up (`../captain.glb`, `../helper.glb`) so the theme folder is ready to check:

```bash
# from Crewdeck's folder
node scripts/crew-theme.mjs ../crewdeck-themes/themes/<name>
node scripts/crew-theme-pictures.mjs ../crewdeck-themes/themes/<name>
```

The example themes build their characters with three.js and `GLTFExporter`, without a 3D program: see the `source/`
folders of crewdeck-theme-happy-cat, -mad-goose and -smooth-agent on GitHub.
