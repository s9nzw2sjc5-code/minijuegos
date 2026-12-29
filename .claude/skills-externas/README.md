# Guías de diseño para Claude

Textos que Claude lee al trabajar en el diseño de los juegos. No forman parte de ellos: ningún juego los carga.

| Guía (`.claude/skills/`) | Para qué | Origen y versión | Licencia |
| --- | --- | --- | --- |
| `impeccable` | Diseñar, revisar y pulir pantallas | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) 4.13.21, `4216d6b1d942f86182a098b63badabaff4019138` | Apache 2.0 |
| `design-taste-frontend`, `taste-copywriting` | Que no parezca hecho con IA; textos claros | [leonxlnx/taste-skill](https://github.com/leonxlnx/taste-skill) 2.6, `033b4aa63209158a6a8dd90c8a20bc2e782efbca` | MIT |
| `gsap-core`, `gsap-timeline`, `gsap-performance`, `gsap-plugins`, `gsap-utils`, `gsap-scrolltrigger` | Animaciones con GSAP | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) `aed9cfd3277740755f6bfc1155c7aa645403b760` | MIT |
| `web-design-guidelines` | Repaso de accesibilidad y uso en el móvil | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) `18e8440f8e9eebe072fe1617bf19af957e942a97` | MIT (según su README) |

## Cambios sobre los originales

- Todas: reglas propias de este repositorio al principio (en GSAP, solo en `gsap-core`).
- `impeccable`: sin el programa que se descarga solo, sin sus avisos automáticos (hooks), sin sus agentes y sin `live`, `generate`, `hooks` y `doctor`, que dependen de él.
- `design-taste-frontend`: sin el aviso automático (hook), sin los programas y sin la colección de fotos y plantillas (122 MB).
- `taste-copywriting`: adaptada al español.
- GSAP: sin las guías de React y de otros frameworks.
- `web-design-guidelines`: sin el apartado para actualizarse por internet.

## No instalado

- [remotion-dev/skills](https://github.com/remotion-dev/skills): hace vídeos con React y su repositorio no indica licencia para copiarlo. En un proyecto de vídeo se instala con `npx remotion skills add`.
- El resto de vercel-labs/agent-skills: React, React Native y publicar en Vercel.

No se actualizan solas. Para quitarlas: borrar esas carpetas de `.claude/skills/` y esta.
