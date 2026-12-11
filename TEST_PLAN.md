# PLAN DE PRUEBAS

## Proyecto Final – QA Automation Framework

### 1. QA Automation Framework – Proyecto Final.

### 2. Aplicaciones bajo prueba

El proyecto contempla la automatización de pruebas para las siguientes aplicaciones web:

**Aplicación 1: TestYard**

Plataforma de práctica que permite realizar pruebas de elementos web, formularios, autenticación y servicios REST.

Sitio web: https://testyard.onrender.com/

**Aplicación 2: Practice Software Testing – Toolshop**

Aplicación de comercio electrónico de demostración que permite realizar pruebas funcionales, consultas de productos, búsquedas, categorías y operaciones relacionadas con el carrito de compras.

Sitio web: https://practicesoftwaretesting.com/

### 3. Objetivo de las pruebas

Implementar un framework de automatización que permita validar los servicios REST y las funcionalidades de interfaz de usuario de TestYard y Toolshop, utilizando herramientas de código abierto e integrando la ejecución de las pruebas mediante un pipeline de Integración Continua (CI) con GitHub Actions.

### 4. Alcance

El proyecto incluye pruebas automatizadas de API y de interfaz de usuario para ambas aplicaciones.

La distribución de las pruebas implementadas es la siguiente:

| Módulo      | Aplicación | Herramienta      | Cantidad |
| ----------- | ---------- | ---------------- | -------: |
| API Testing | TestYard   | Postman / Newman |       15 |
| API Testing | Toolshop   | Postman / Newman |        7 |
| API Testing | TestYard   | Playwright       |        5 |
| API Testing | Toolshop   | Playwright       |        5 |
| UI Testing  | TestYard   | Playwright       |        5 |
| UI Testing  | Toolshop   | Playwright       |        5 |
| **Total**   |            |                  |   **42** |

El alcance contempla:

- Validación de endpoints REST.
- Verificación de códigos de respuesta HTTP.
- Validación de estructuras y datos JSON.
- Pruebas de escenarios positivos y negativos.
- Automatización de funcionalidades de interfaz.
- Implementación del patrón Page Object Model (POM).
- Ejecución automatizada mediante GitHub Actions.

### 5. Funcionalidades que serán probadas

**TestYard**

- Consultas y operaciones sobre usuarios.
- Creación y actualización de información.
- Validación de usuarios existentes e inexistentes.
- Respuestas de autenticación.
- Carga y navegación de la aplicación.
- Interacción con elementos de la interfaz.

**Toolshop**

- Consulta de productos.
- Consulta de detalles de productos.
- Consulta de categorías.
- Filtrado de productos.
- Validación de información de productos.
- Búsqueda de productos.
- Visualización de detalles.
- Agregar productos al carrito.
- Validación de productos en el carrito.

### 6. Herramientas utilizadas

| Herramienta        | Uso dentro del proyecto                       |
| ------------------ | --------------------------------------------- |
| JavaScript         | Lenguaje de programación                      |
| Node.js            | Entorno de ejecución                          |
| Visual Studio Code | Editor de código                              |
| Postman            | Diseño y ejecución de pruebas API             |
| Newman             | Ejecución automatizada de colecciones Postman |
| Playwright         | Automatización de pruebas API y UI            |
| Git                | Control de versiones                          |
| GitHub             | Almacenamiento del repositorio                |
| GitHub Actions     | Integración Continua (CI)                     |

### 7. Tipos de pruebas

**7.1 API Testing con Postman y Newman**

Se realizan solicitudes HTTP para validar los endpoints de ambas aplicaciones.

Las validaciones incluyen:

- Códigos de estado HTTP.
- Estructura de las respuestas JSON.
- Existencia de campos obligatorios.
- Tipos de datos.
- Información esperada.
- Respuestas ante solicitudes incorrectas.

**7.2 API Testing con Playwright**

Se automatizan solicitudes a los servicios REST mediante JavaScript y Playwright.

Se verifican los códigos de respuesta, los datos recibidos y el comportamiento de los endpoints.

**7.3 UI Testing con Playwright**

Se automatizan interacciones con las aplicaciones web para verificar que las funcionalidades principales respondan correctamente.

Se utilizan pruebas independientes y el patrón Page Object Model para organizar los elementos y las acciones de cada página.

**7.4 Integración Continua con GitHub Actions**

Se configura un workflow para ejecutar automáticamente las pruebas cuando se realiza un Push o Pull Request hacia la rama principal (`main`).

El pipeline contempla la instalación de dependencias, ejecución de Newman, ejecución de Playwright y almacenamiento de reportes.

### 8. Criterios de aceptación

El proyecto se considera satisfactorio cuando se cumplen las siguientes condiciones:

- Se implementan al menos 15 pruebas de API con Postman y Newman.
- Se implementan al menos 10 pruebas de API con Playwright.
- Se implementan al menos 10 pruebas de UI con Playwright.
- Las pruebas validan los resultados esperados de cada escenario.
- Se implementa el patrón Page Object Model (POM).
- GitHub Actions ejecuta las pruebas automáticamente mediante Push o Pull Request.
- Se generan reportes que permiten identificar los resultados de ejecución.

### 9. Riesgos y limitaciones

Durante la ejecución de las pruebas se pueden presentar las siguientes situaciones:

- Indisponibilidad temporal de las aplicaciones.
- Problemas de conexión o latencia.
- Cambios en los endpoints o en las interfaces.
- Modificaciones en los datos de prueba.
- Problemas de sincronización durante las pruebas de interfaz.
- Fallos en servicios externos que afecten la ejecución del pipeline.

Para reducir estos riesgos, se utilizarán datos de prueba y ambientes de demostración, evitando información personal real y operaciones de pago reales.
