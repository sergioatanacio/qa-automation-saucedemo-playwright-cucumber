# Reto de Automatizacion QA - FrontEnd

Automatizacion de pruebas para [Sauce Demo](https://www.saucedemo.com/) usando **Playwright + Cucumber (Gherkin)** y patron **Page Object Model**.

## Requisitos
- Node.js 18+
- npm 9+

## Instalacion
```bash
npm install
npx playwright install chromium
```

## Configuracion (opcional)
Puedes crear un archivo `.env` basado en `.env.example`:

```env
BASE_URL=https://www.saucedemo.com/
HEADLESS=true
```

## Ejecucion de pruebas
- Suite completa:
```bash
npm test
```

- Ejecutar en modo visible:
```bash
npm run test:headed
```

- Ejecutar visible y lento (demo paso a paso):
```bash
npm run test:demo
```

- Por feature:
```bash
npm run test:auth
npm run test:cart
npm run test:checkout
```

## Cobertura implementada
- Login exitoso con `standard_user / secret_sauce`.
- Login fallido con credenciales invalidas.
- Login fallido con `locked_out_user / secret_sauce`.
- Agregar producto al carrito.
- Validar producto en carrito.
- Completar checkout hasta confirmacion.

## Estructura del proyecto
```text
features/
  authentication.feature
  cart.feature
  checkout.feature
  step-definitions/
  support/
src/
  pages/
docs/
  automation-strategy.md
```

## Reportes
Al ejecutar las pruebas se generan en `reports/`:
- `cucumber-report.html`
- `cucumber-report.json`
- `screenshots/` (solo en escenarios fallidos)

## Patron de diseno
Se aplico **Page Object Model** para separar:
- Localizadores y acciones de UI (pages).
- Flujo de negocio (steps).
- Configuracion y ciclo de vida (hooks/world).
