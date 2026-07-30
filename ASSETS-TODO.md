# Salty Sisters — offene Assets & TODOs

Alles funktioniert mit Platzhaltern. Diese Punkte machen die Seite final:

## Medien
- **Hero-Video** (`packages/web/public/hero-video.mp4`): aktuell Platzhalter. Ersetzen durch das echte Intro-Video (Hochformat/Querformat, muted, loop-fähig). Poster: `hero-poster.jpg`.
- **Liquid-Lettering PNG** (optional): Die grosse „GANZ FREI"-Headline ist derzeit ein CSS-Gradient-Platzhalter (`LiquidHeading`, `data-todo="liquid-asset"`). Wenn ein echtes „flüssiges" Lettering-PNG kommt, in `LiquidHeading` via `imageSrc`-Prop einsetzen.
- **Fotos**: aktuell Platzhalterbilder unter `packages/web/public/photos/`. Finale Bilder gleich benennen oder Pfade im Admin/Seed anpassen. Founderinnen nutzen `celina-solo.jpg` / `sonja-solo.jpg`, Duo-Banner `036A9109.jpg`.

## Links
- **Worship-Link** & **Podcast-Link**: In `components/MediaButtons.tsx` stehen `href="#"` mit `data-todo="link"`. Echte URLs (Spotify/YouTube etc.) einsetzen.

## Inhalte / Freigabe
- **Sonjas neue Rolle**: Bio wurde auf „Mitgründerin" (nicht mehr operative Leitung) angepasst — Text im Admin-Panel unter *Founderinnen* prüfen/anpassen.
- **Gruppen**: 4 Beispielgruppen (Zürich, Bern, München, Wien) sind angelegt. Über `/admin` → *Gruppen* mit echten Daten ersetzen. **Wichtig:** Öffentlich wird die Position nur ungefähr als Kreis gezeigt (Koordinaten werden serverseitig gerundet + leicht versetzt) — nie die exakte Adresse.

## Admin-Zugang
- Admin-Account ist angelegt (E-Mail/Passwort aus dem sicheren Formular). Login unter `/admin`. Passwort ändern → `scripts/create-admin.ts` erneut mit neuen `.env`-Werten laufen lassen.

## Palette (aktiv)
- Orange: `#ff6d00`–`#ff9e00` · Violett: `#240046`–`#9d4edd` · Creme-Hintergrund `#fdfbf7`.
- Fonts: Anton (Display/Poster), Archivo (Labels), Oswald (Headings), DM Sans (Body).
