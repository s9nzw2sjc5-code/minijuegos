# Fase 3 · Diagnóstico y propuesta

Rama `feature/cozy-progression-phase3`, desde `1541027`.

## Qué hay

| Pieza | Qué hace | Qué necesita la Fase 3 |
|---|---|---|
| `reglas.js` | Niveles y premios | Nada |
| `almacen.js` | Valida y guarda | Aceptar logros y compras en el perfil |
| `motor.js` | Única puerta para cambiar un perfil | Dar logros en el mismo guardado; comprar y ponerse cosas |
| `puente.js` | Avisos de los juegos | Nada |
| `portada.js` | Perfil dentro de `index.html` | Pestañas Logros y Tienda |

El registro de movimientos ya admite importes negativos y rechaza un saldo por debajo de cero, así que las compras caben sin cambiar el formato.

## Un fallo de la Fase 1 encontrado en la auditoría

El perfil recuerda los nombres de las últimas 600 partidas y exige que todo movimiento guardado tenga el suyo. Las partidas sin premio (desde la undécima del día) gastan nombre, pero no crean movimiento. Con unas 45 partidas diarias, al decimocuarto día el perfil deja de ganar nada. Lo he reproducido. No se pierde lo ganado antes. Se corrige en esta fase, en `compacta`.

## Propuesta

- **`meta/catalogo.js`** (nuevo): los logros y los productos, con sus condiciones, premios y precios. Solo datos y cálculos.
- **`meta/dibujos.js`** (nuevo): dibujos de avatares, marcos y fondos.
- **`meta/vitrina.js`** (nuevo): las pantallas de Logros y Tienda, dentro de Perfil. Sin páginas aparte, que romperían el uso sin internet.
- **Perfil:** tres campos nuevos, `logros`, `compras` y `puesto`. Los perfiles de las Fases 1 y 2 valen sin convertirlos.

### Logros

- Se dan solos, en el mismo guardado que la partida o la compra. No pueden quedarse a medias ni darse dos veces.
- Sus categorías son las del plan: Explorador, Habilidoso, Constante, Coleccionista y Maestro.
- **Sin premios retroactivos:** lo que un perfil ya tuviera cumplido se marca como conseguido, sin XP ni monedas.
- «Habilidoso» usa el récord global, no la mejor marca personal, por la decisión de la Fase 2.

### Tienda

- Solo cosméticos del Perfil: avatares, marcos y fondos. Ninguno afecta a los juegos.
- El plan habla también de temas, modos y paquetes. Quedan fuera, porque obligarían a tocar los juegos o el aspecto general.
- Precio visible y confirmación antes de gastar. Saldo y propiedad se comprueban en la misma operación.
- Los productos son de cada perfil. No hay devoluciones.

### Archivos que se tocan

`meta/`, `index.html` (estilos y carga), `sw.js`, `README.md`, `docs/` y `tests/`. Ningún juego.
