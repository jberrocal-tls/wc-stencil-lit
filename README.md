# WC Stress - Monorepo

Monorepo para experimentar con Web Components usando React, Lit y Stencil.

## Estructura del Proyecto

```
wc-stress/
├── packages/
│   ├── react-app/          # Aplicación React (consumidor)
│   ├── lit-components/     # Componentes Lit
│   └── stencil-components/ # Componentes Stencil
└── package.json            # Configuración del workspace
```

## Prerequisitos

- Node.js >= 18.0.0
- npm >= 9.0.0

## Instalación

```bash
npm install
```

## Scripts Disponibles

### Desarrollo

```bash
# Ejecutar todos los proyectos en desarrollo
npm run dev

# Ejecutar proyectos individuales
npm run dev:react      # React app en http://localhost:3000
npm run dev:lit        # Lit components en http://localhost:3001
npm run dev:stencil    # Stencil components en http://localhost:3002
```

### Build

```bash
# Build de todos los proyectos
npm run build

# Build de proyectos individuales
npm run build:react
npm run build:lit
npm run build:stencil
```

## Próximos Pasos

1. Crear componentes en `packages/lit-components/src/`
2. Crear componentes en `packages/stencil-components/src/components/`
3. Integrar los componentes en la aplicación React

## Tecnologías

- **React 18** - Aplicación principal
- **Lit 3** - Web Components con Lit
- **Stencil 4** - Web Components con Stencil
- **Vite 5** - Build tool y dev server
- **TypeScript 5** - Type safety
