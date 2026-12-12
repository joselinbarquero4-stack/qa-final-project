# QA Automation Framework – Proyecto Final

## 1. Descripción del proyecto

Este proyecto forma parte de mi formación en QA Automation. El objetivo fue poner en práctica los conocimientos adquiridos durante el curso mediante la creación de pruebas automatizadas para dos aplicaciones: TestYard y Practice Software Testing (Toolshop).

Durante el desarrollo trabajé con pruebas de API y pruebas de interfaz de usuario (UI), utilizando herramientas como Postman, Newman y Playwright.

También trabajé en la organización de los casos de prueba, la documentación del proyecto y la ejecución de pruebas automatizadas para identificar posibles errores y verificar el funcionamiento de las aplicaciones.

## 2. Objetivos

- Automatizar pruebas de servicios REST.
- Validar funcionalidades de las aplicaciones mediante pruebas de interfaz de usuario.
- Implementar pruebas positivas y negativas.
- Organizar las pruebas UI utilizando el patrón Page Object Model (POM).
- Integrar la ejecución automatizada mediante GitHub Actions.

## 3. Aplicaciones bajo prueba

### TestYard

Aplicación de práctica para realizar pruebas de API y funcionalidades de autenticación.

Sitio web: https://testyard.onrender.com/

### Practice Software Testing - Toolshop

Aplicación de comercio electrónico de demostración que permite probar consultas, búsquedas y funcionalidades relacionadas con productos y carrito de compras.

Sitio web: https://practicesoftwaretesting.com/

## 4. Tecnologías utilizadas

| Tecnología         | Descripción                                   |
| ------------------ | --------------------------------------------- |
| JavaScript         | Lenguaje de programación                      |
| Node.js            | Entorno de ejecución                          |
| Postman            | Diseño y ejecución de pruebas API             |
| Newman             | Ejecución automatizada de colecciones Postman |
| Playwright         | Automatización de pruebas API y UI            |
| Git                | Control de versiones                          |
| GitHub             | Repositorio del proyecto                      |
| GitHub Actions     | Integración Continua                          |
| Visual Studio Code | Editor de código                              |

## 5. Requisitos de instalación

Para ejecutar el proyecto se requiere:

- Node.js y npm.
- Git.
- Visual Studio Code (recomendado).
- Navegadores compatibles con Playwright.

## 6. Instalación de dependencias

Clonar el repositorio:

```bash
git clone https://github.com/joselinbarquero4-stack/qa-final-project.git
```

Ingresar a la carpeta del proyecto:

```bash
cd qa-final-project
```

Instalar las dependencias:

```bash
npm install
```

Instalar los navegadores de Playwright:

```bash
npx playwright install
```

## 7. Configuración de variables de entorno

Las pruebas API de TestYard utilizan la variable de entorno `TESTYARD_SANDBOX_ID`.

Antes de ejecutar las pruebas localmente, configurar el identificador del sandbox:

**PowerShell:**

```powershell
$env:TESTYARD_SANDBOX_ID="TU_SANDBOX_ID"
```

Reemplazar `TU_SANDBOX_ID` por el identificador correspondiente.

Para la ejecución en GitHub Actions, configurar `TESTYARD_SANDBOX_ID` como un secreto del repositorio y utilizarlo en el workflow.

## 8. Ejecución de pruebas Newman

Para ejecutar la colección de Postman mediante Newman:

```bash
npm run test:newman
```

La colección contiene pruebas API para TestYard y Toolshop.

## 9. Ejecución de pruebas API con Playwright

Para ejecutar las pruebas API:

```bash
npm run test:api
```

## 10. Ejecución de pruebas UI con Playwright

Para ejecutar las pruebas de interfaz de usuario:

```bash
npm run test:ui
```

Para ejecutar todas las pruebas de Playwright:

```bash
npm test
```

## 11. Visualización de reportes

Playwright genera un reporte HTML con los resultados de ejecución.

Para visualizarlo:

```bash
npx playwright show-report
```

El reporte permite revisar los resultados de las pruebas, identificar errores y consultar los detalles de ejecución.

En GitHub Actions, el reporte de Playwright se almacena como un artefacto descargable.

## 12. GitHub Actions – Integración Continua

El proyecto utiliza GitHub Actions para ejecutar automáticamente las pruebas cuando se realiza un Push o Pull Request hacia la rama `main`.

El workflow contempla:

1. Descargar el repositorio.
2. Configurar Node.js.
3. Instalar las dependencias.
4. Instalar los navegadores de Playwright.
5. Ejecutar las pruebas Newman.
6. Ejecutar las pruebas Playwright API y UI.
7. Almacenar el reporte de Playwright como artefacto.

**Repositorio GitHub:**

https://github.com/joselinbarquero4-stack/qa-final-project

**Workflow:**

`.github/workflows/ci.yml`
