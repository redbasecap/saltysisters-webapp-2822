# Salty Sisters Rework — Progress

## Status
- [x] Plan approved
- [x] ask_secrets for ADMIN_EMAIL/ADMIN_PASSWORD (awaiting submit — not yet in .env)
- [x] Design tokens: orange/violet palette in styles.css (sage→violet, sand→cream, orange→brand orange) + poster/marquee/liquid/spin helpers
- [ ] Backend: schema (groups, teamMembers, founders) + Better Auth email/password + oRPC routes (groups/team/founders)
- [ ] Frontend components: MediaButtons, LiquidHeading, MarqueeStrip, CircleBadge, Community (radius-only DB), Team, Founders
- [ ] Homepage restructure (index.tsx)
- [ ] Admin panel /admin + login + CRUD tabs
- [ ] Founders content + Sonja wording
- [ ] i18n updates de/en
- [ ] ASSETS-TODO.md
- [ ] Verify: db:push, build, typecheck, dev + screenshots, privacy check
- [ ] Deliver

## Key decisions
- email/password only (no managed OAuth) → base Better Auth config
- Map: radius circles only, coords rounded server-side, per-group mailto
- Palette tokens central in styles.css @theme; existing sage-*/sand-* classes remapped

## Notes
- App root: /home/user/salty-sisters ; web pkg: packages/web
- Dev server target port 4200
