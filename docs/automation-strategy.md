# Informe breve de estrategia de automatizacion

## Enfoque
Se implemento un framework BDD con Cucumber y Playwright enfocado en flujos criticos de negocio en Sauce Demo:

- Inicio de sesion exitoso.
- Inicio de sesion fallido por credenciales invalidas.
- Inicio de sesion fallido para usuario bloqueado.
- Agregar producto al carrito y validacion de visualizacion en carrito.
- Checkout completo hasta confirmacion.

## Patron de diseno aplicado
Se aplico **Page Object Model (POM)** para aislar localizadores y acciones por pagina:

- `LoginPage`
- `ProductsPage`
- `CartPage`
- `CheckoutPage`

Esto reduce duplicacion, mejora mantenibilidad y facilita cambios de UI.

## Arquitectura de pruebas
- **Feature files**: describen el comportamiento en lenguaje Gherkin.
- **Step definitions**: traducen pasos de negocio a acciones automatizadas.
- **World + Hooks**:
  - Inicializacion de browser/context/page por escenario.
  - Manejo centralizado de tiempo de espera.
  - Captura de screenshot en fallo.
  - Generacion de reportes HTML y JSON.

## Cobertura respecto al reto
- Credenciales validas: `standard_user / secret_sauce`.
- Credenciales invalidas: validacion de mensaje de error.
- Usuario bloqueado: `locked_out_user / secret_sauce` con validacion de bloqueo.
- Flujo de carrito y checkout exitoso hasta mensaje final.

## Riesgos y mejoras futuras
- Agregar ejecucion en CI (GitHub Actions).
- Implementar tags por tipo de suite (`@smoke`, `@regression`).
- Incorporar validacion visual y/o API contract tests complementarios.
- Parametrizar datos de prueba en tablas/fixtures para ampliar cobertura.

