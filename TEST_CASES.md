# TEST CASES – QA Automation Framework

## Información general

**Proyecto:** QA Automation Framework  
**Aplicaciones bajo prueba:** TestYard y Practice Software Testing - Toolshop  
**Herramientas:** Postman, Newman y Playwright.

## Casos de prueba

Este documento contiene los casos de prueba automatizados para validar las funcionalidades de las aplicaciones TestYard y Toolshop mediante pruebas de API y de interfaz de usuario (UI).

Cada caso de prueba incluye los siguientes campos:

- Test ID
- Application
- Test Name
- Preconditions
- Test Steps
- Expected Result
- Actual Result
- Status

## 1. Newman – API Testing

**TestYard API Case**

| Test ID | Application | Test Name                 | Expected Result | Status |
| ------- | ----------- | ------------------------- | --------------- | ------ |
| TY-01   | TestYard    | Health Check              | HTTP 200        | Passed |
| TY-02   | TestYard    | Get Users                 | HTTP 200        | Passed |
| TY-03   | TestYard    | Get User by ID            | HTTP 200        | Passed |
| TY-04   | TestYard    | Get Users with Pagination | HTTP 200        | Passed |
| TY-05   | TestYard    | Get Users with Limit      | HTTP 200        | Passed |
| TY-06   | TestYard    | Get User Not Found        | HTTP 404        | Passed |
| TY-07   | TestYard    | Create User               | HTTP 201        | Passed |
| TY-08   | TestYard    | Update User (PUT)         | HTTP 200        | Passed |
| TY-09   | TestYard    | Update User (PATCH)       | HTTP 200        | Passed |
| TY-10   | TestYard    | Delete User               | HTTP 204        | Passed |
| TY-11   | TestYard    | Get API Headers           | HTTP 200        | Passed |
| TY-12   | TestYard    | Get API IP Address        | HTTP 200        | Passed |
| TY-13   | TestYard    | Get API Status            | HTTP 200        | Passed |
| TY-14   | TestYard    | API Echo POST             | HTTP 200        | Passed |
| TY-15   | TestYard    | API Echo GET              | HTTP 200        | Passed |

**Toolshop API Case**

| Test ID | Application | Test Name                    | Expected Result | Status |
| ------- | ----------- | ---------------------------- | --------------- | ------ |
| TS-01   | Toolshop    | Get Products                 | HTTP 200        | Passed |
| TS-02   | Toolshop    | Get Product by ID            | HTTP 200        | Passed |
| TS-03   | Toolshop    | Get Products by Category     | HTTP 200        | Passed |
| TS-04   | Toolshop    | Search Products              | HTTP 200        | Passed |
| TS-05   | Toolshop    | Get Categories               | HTTP 200        | Passed |
| TS-06   | Toolshop    | Get Brands                   | HTTP 200        | Passed |
| TS-07   | Toolshop    | Get Products with Pagination | HTTP 200        | Passed |

## 2. Playwright – API Testing

**TestYard API – Playwright**

| Test ID   | Application | Test Name                                   | Expected Result | Status |
| --------- | ----------- | ------------------------------------------- | --------------- | ------ |
| TY-API-01 | TestYard    | Consultar lista de usuarios                 | HTTP 200        | Passed |
| TY-API-02 | TestYard    | Consultar usuario por ID                    | HTTP 200        | Passed |
| TY-API-03 | TestYard    | Consultar usuario inexistente               | HTTP 404        | Passed |
| TY-API-04 | TestYard    | Consultar usuarios con paginación           | HTTP 200        | Passed |
| TY-API-05 | TestYard    | Consultar usuarios con límite de resultados | HTTP 200        | Passed |

**Toolshop API – Playwright**

| Test ID   | Application | Test Name                     | Expected Result | Status |
| --------- | ----------- | ----------------------------- | --------------- | ------ |
| TS-API-01 | Toolshop    | Consultar lista de productos  | HTTP 200        | Passed |
| TS-API-02 | Toolshop    | Consultar producto por ID     | HTTP 200        | Passed |
| TS-API-03 | Toolshop    | Buscar productos por nombre   | HTTP 200        | Passed |
| TS-API-04 | Toolshop    | Consultar lista de categorías | HTTP 200        | Passed |
| TS-API-05 | Toolshop    | Consultar lista de marcas     | HTTP 200        | Passed |

## 3. Playwright – UI Testing

**TestYard UI – Playwright**

| Test ID  | Application | Test Name                               | Expected Result                 | Status |
| -------- | ----------- | --------------------------------------- | ------------------------------- | ------ |
| TY-UI-01 | TestYard    | Abrir página principal de TestYard      | Página principal visible        | Passed |
| TY-UI-02 | TestYard    | Iniciar sesión exitosamente             | Inicio de sesión exitoso        | Passed |
| TY-UI-03 | TestYard    | Cerrar sesión exitosamente              | Botón de login visible          | Passed |
| TY-UI-04 | TestYard    | Validar login con campos vacíos         | Mensajes de validación visibles | Passed |
| TY-UI-05 | TestYard    | Validar login con contraseña incorrecta | Mensaje de error visible        | Passed |

**Toolshop UI – Playwright**

| Test ID  | Application | Test Name                           | Expected Result                | Status |
| -------- | ----------- | ----------------------------------- | ------------------------------ | ------ |
| TS-UI-01 | Toolshop    | Cargar página principal de Toolshop | Página principal visible       | Passed |
| TS-UI-02 | Toolshop    | Buscar productos                    | Productos encontrados          | Passed |
| TS-UI-03 | Toolshop    | Ver detalles de un producto         | Detalles del producto visibles | Passed |
| TS-UI-04 | Toolshop    | Agregar producto al carrito         | Botón de agregar visible       | Passed |
| TS-UI-05 | Toolshop    | Validar producto en el carrito      | Producto visible en el carrito | Passed |
