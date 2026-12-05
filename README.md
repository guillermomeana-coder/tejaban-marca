# El Tejaban by Miguel's — Propuestas de Marca

Guia interactiva de identidad visual para el restaurante **El Tejaban by Miguel's**, Merida Zona Norte. Apertura marzo 2027.

**Live:** https://tejaban-marca-nu.vercel.app

## Que es

17 logos x 4 direcciones de marca = 68 combinaciones. El cliente elige un logo y una direccion, y se combinan. Incluye mockups, diagnostico del logo actual y detalle de cada direccion.

## Stack

- Next.js 16 + React 19 + Tailwind CSS
- Inline styles (no utility classes en JSX)
- SVGs del logo original via CSS mask
- Deploy en Vercel

## Archivos clave

| Archivo | Que hace |
|---|---|
| `app/components/LogoVisuals.tsx` | Todos los logos renderizados como componentes React |
| `app/data/brand-data.json` | Datos de marca: logos, direcciones, colores, recomendaciones |
| `app/components/DirectionDetail.tsx` | 6 slides horizontales por cada direccion |
| `app/components/ComboMatrix.tsx` | Matriz de 17x4 combinaciones |
| `app/components/LogoCard.tsx` | Card individual de cada logo con previews y rationale |
| `app/components/MockupSection.tsx` | Mockups CSS: taza, fachada, menu, Instagram |
| `app/components/GuideSection.tsx` | Guia de eleccion + 3 recomendaciones |
| `app/page.tsx` | Layout principal |
| `public/svgs/` | 3 SVGs: tj-icono.svg (completo), tj-techo.svg (solo techo), tj-charro.svg (solo charro) |

## Preferencias de diseno / que mejorar

- **Prolijidad ante todo.** Los logos deben verse limpios y profesionales. Nada de errores basicos como texto tapado, proporciones rotas o elementos desalineados.
- **Ticket promedio $700 MXN.** No es caro pero debe verse moderno y con clase. Tex-Mex premium, no cadena.
- **El logo de Bloques (6G) usa colores fijos** (#C4502E barro, #7E2F18 oscuro, #2A251E tizne). Es fiel a la imagen de referencia en Desktop/lit.png.
- **Las versiones simplificadas (5J, 5K, 5L)** son el mismo logo original pero presentado de forma mas limpia. Usar los SVGs existentes (tj-techo.svg, tj-charro.svg, tj-icono.svg).
- **No quitar nada sin pedir.** Solo agregar. Si algo esta mal, arreglarlo, no borrarlo.
- **Responsive obligatorio.** Lo ven del celular seguro. Las clases `r-*` en globals.css manejan los breakpoints.
- **La nota al final es clave:** "Esto es un muestreo. Su respuesta nos ayudara a profundizar sobre alguno de estos conceptos u otro diferente que quieran explorar."
- **Direcciones: indicar claramente que se desliza.** La barra con flecha arriba de los slides es necesaria.
- **Animaciones sutiles, no exageradas.** ScrollReveal, hover effects, preloader con el charro. No agregar cosas que distraigan del contenido.
- **Colores de la marca:**
  - Barro: #C4502E (principal)
  - Oscuro: #7E2F18
  - Cal: #F3F1EA (fondo claro)
  - Tizne: #2A251E (textos oscuros)
  - Cobalto: #1F3A4D (talavera)
  - Oro: #C5994E (noche)
- **Tipografia:** Montserrat (sans), DM Serif Display (serif), JetBrains Mono (mono/codigo)

## Correr local

```bash
npm install
npm run dev
# http://localhost:3000
```

## Deploy

```bash
vercel --prod --yes
```
