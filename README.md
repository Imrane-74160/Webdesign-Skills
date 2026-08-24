# Vidéo TikTok — Skill « Elementor Intégration »

Vidéo de promotion 1080×1920 (9:16), 30 fps, 30 s, réalisée avec
[Remotion](https://www.remotion.dev) en TypeScript. Aucun asset externe :
mockups, logos évocateurs et icônes sont codés en CSS/SVG ; la police Inter
(variable) est auto-hébergée dans `public/fonts`.

## Timeline

| Scène | Timecode | Contenu |
| --- | --- | --- |
| S1 Hook | 0 – 3.5 s | Phone cassé flottant en 3D sur piédestal lumineux + « Ton site est parfait… sauf sur mobile. » |
| S2 Problème | 3.5 – 8 s | Cascade de pills gradient en flip 3D (rolodex) |
| S3 Solution | 8 – 14 s | Impact d'orbe → wipe circulaire avec flash violet, titre cinétique, flux Figma → Elementor, badge JSON avec shine |
| S4 Démo | 14 – 21 s | 3 devices flottants, morphing broken → fixed déclenché par l'orbe, flashs de lueur |
| S5 Preuves | 21 – 26 s | Grille de tuiles app-icon avec compteur et cubes 3D |
| S6 CTA | 26 – 30 s | Flood violet, pills blanches inversées, l'orbe se pose dans le point du « i » de « bio » |

Langage motion inspiré d'une référence @refined.motion : whip-pans
verticaux/horizontaux avec motion blur et traînée violette (`Swoosh`),
typographie cinétique (tilt), vignette radiale sur fond blanc, finale en
flood de couleur. Une orbe violette traverse toute la vidéo et déclenche
chaque transformation ; timeline détaillée dans `src/TikTokVideo.tsx`.

## Structure

- `src/theme.ts` — palette, ombres, safe zones TikTok, chargement d'Inter
- `src/components/` — `AnimatedText` (mot/lettre, blur+spring, tilt), `Pop`,
  `GlassCard`, `DeviceFrame`, `SiteMockup` (layouts desktop / broken / fixed
  + morphing), `Orb`, `WipeIn` (wipe + flash violet), `Swoosh`, `MiniCube`,
  `CheckBadge`, `Marks`, `Background`, `Grain`
- `src/scenes/S1Hook.tsx` … `S6CTA.tsx` — une scène par fichier

## Commandes

```bash
npm install
npm run dev        # Remotion Studio (prévisualisation)
npm run lint       # ESLint + tsc
npx remotion render TikTokSkillElementor out/tiktok-skill-elementor.mp4 --codec=h264 --crf=18
```

Dans un environnement headless où Chromium complet refuse l'ancien mode
headless, ajouter :
`--browser-executable=/opt/pw-browsers/chromium_headless_shell-1194/chrome-linux/headless_shell`
