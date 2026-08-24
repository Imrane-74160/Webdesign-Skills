# Vidéo TikTok — Skill « Elementor Intégration »

Vidéo de promotion 1080×1920 (9:16), 30 fps, 30 s, réalisée avec
[Remotion](https://www.remotion.dev) en TypeScript. Aucun asset externe :
mockups, logos évocateurs et icônes sont codés en CSS/SVG ; la police Inter
(variable) est auto-hébergée dans `public/fonts`.

## Timeline

| Scène | Timecode | Contenu |
| --- | --- | --- |
| S1 Hook | 0 – 3.5 s | Mockup cassé dans un smartphone + « Ton site est parfait… sauf sur mobile. » |
| S2 Problème | 3.5 – 8 s | 3 pain points en pills qui s'empilent |
| S3 Solution | 8 – 14 s | Wipe circulaire, titre du skill, flux Figma → Elementor, badge JSON |
| S4 Démo | 14 – 21 s | 3 devices, morphing broken → fixed déclenché par l'orbe |
| S5 Preuves | 21 – 26 s | Compteurs + garanties en cascade |
| S6 CTA | 26 – 30 s | Monogramme, halo, l'orbe se pose dans le point du « i » de « bio » |

Une orbe violette traverse toute la vidéo et déclenche les transitions
(wipes circulaires et zoom-through) ; timeline détaillée dans
`src/TikTokVideo.tsx`.

## Structure

- `src/theme.ts` — palette, ombres, safe zones TikTok, chargement d'Inter
- `src/components/` — `AnimatedText`, `Pop`, `GlassCard`, `DeviceFrame`,
  `SiteMockup` (layouts desktop / broken / fixed + morphing), `Orb`,
  `WipeIn`, `CheckBadge`, `Marks`, `Background`, `Grain`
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
