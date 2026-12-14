# NeuroCIAM

NeuroCIAM es una plataforma para apoyar al CIAM en la detección temprana de cambios cognitivos en adultos mayores. Esta versión corre como app React + Vite dentro de Figma Make y presenta la experiencia SaaS principal: dashboard, evaluaciones cognitivas, resultados, panel del personal, perfil, alertas y reportes.

## Ejecutar

```bash
pnpm install
pnpm dev     # desarrollo
pnpm build   # versión para publicar en dist/
```

## Qué incluye

- **Portada** (`#/`): presentación, juego de la mesa que se puede probar ahí mismo y ajustes de accesibilidad en vivo.
- **Panel** (`#/panel/...`), con una dirección propia para cada pantalla:
  - Inicio, actividades, resultados, perfil y accesibilidad para la persona mayor.
  - Personas a cargo, alertas, reportes y ajustes de juegos para el equipo del CIAM.
- **Cuatro actividades**: memoria visual, secuencias, orientación temporal (usa la fecha real) y atención visual.
- **Accesibilidad**: texto grande, alto contraste y guía de voz. Quedan guardados en el dispositivo.

No hay servidor: las personas y los puntajes son ficticios y están en `src/data/demo.ts`. Lo que se agrega o se marca como atendido se pierde al recargar.

## Diseño

- Colores, tamaños y modos de accesibilidad: variables al inicio de `src/index.css`.
- Letra: Atkinson Hyperlegible Next, creada por el Braille Institute para personas con baja visión (licencia OFL en `public/fonts`).
- Objetos, personas y video: escenas 3D propias, hechas para este proyecto. No representan a personas reales.

## Base de datos

El contrato de datos está en `prisma/schema.prisma` y modela:

- `User`
- `OlderAdult`
- `Game`
- `Question`
- `Evaluation`
- `Result`
- `Activity`
- `Alert`
- `Report`

Para convertirlo en el stack final solicitado, el siguiente paso natural es migrar este frontend a Next.js 15 App Router, instalar Prisma/NextAuth y conectar Server Actions/API Routes contra PostgreSQL.

## Nota de IA

Las recomendaciones y alertas de la interfaz están redactadas como indicadores de apoyo para el personal del CIAM. El producto evita diagnosticar enfermedades y debe mantener esa restricción también al conectar OpenAI API.
