# NeuroCIAM

NeuroCIAM es una plataforma para apoyar al CIAM en la detección temprana de cambios cognitivos en adultos mayores. Esta versión corre como app React + Vite dentro de Figma Make y presenta la experiencia SaaS principal: dashboard, evaluaciones cognitivas, resultados, panel del personal, perfil, alertas y reportes.

## Ejecutar

El servidor de desarrollo de Figma Make ya está corriendo en el puerto configurado por `$PORT`.

```bash
pnpm install
pnpm build
```

## Módulos incluidos

- Dashboard para adulto mayor con agenda, progreso y evolución semanal.
- Evaluaciones cognitivas interactivas: memoria visual, secuencias, orientación temporal y atención visual.
- Panel del personal con búsqueda, filtros, estadísticas, gráficos y tabla de adultos mayores.
- Perfil individual con datos personales, contacto familiar, historial y plan de actividades.
- Alertas por disminución de rendimiento con prioridad y recomendación de apoyo.
- Reportes ejecutivos con KPIs, gráficos, heatmap y exportaciones simuladas.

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
