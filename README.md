# IPTV Premiere

Site oficial do **IPTV Premiere** (`https://iptvpremiere.site`) — Futebol e esportes ao vivo em 4K 60fps com baixíssimo delay, 35.000+ canais, filmes e séries sem travar.

## Stack
- TanStack Start + TanStack Router + React 19
- Tailwind CSS v4 (Night Stadium Emerald & Floodlight Lime Dark Mode)
- Nitro (`node-server` preset para deploy via Dockerfile / Easypanel)

## Desenvolvimento e Build

```sh
npm install
npm run dev
```

Build de produção:

```powershell
$env:NITRO_PRESET='node-server'; npx vite build
```
