
# Around The U.S. (React + TypeScript)

Aplicación web interactiva desarrollada con **React**, **TypeScript** y **Vite** para explorar tarjetas de lugares, gestionar el perfil de usuario y abrir ventanas modales (*popups*) con validación de formularios en tiempo real.

## Enlaces del proyecto

* **Repositorio en GitHub:** `https://github.com/akikosato81-maker/web_project_around_react.git` 

## Funcionalidades

* **Integración con API y estado global (`App` y `CurrentUserContext`):**
  * Carga inicial en montaje de información de usuario y tarjetas desde la API de TripleTen.
  * Levantamiento de estado en `App` (`currentUser`, `cards`, `popup`) y provisión de datos y controladores mediante `CurrentUserContext.Provider`.
* **Galería de tarjetas (`Card` y `Main`):**
  * Renderizado dinámico de tarjetas con imagen, título, estado de "me gusta" (`isLiked`) y botón de eliminar.
  * Alternar "me gusta" y eliminar tarjetas sincronizando el estado local con el servidor.
  * Modal de confirmación (`RemoveCard`) antes de eliminar una tarjeta.
* **Sistema de ventanas modales (`Popup`):**
  * Apertura dinámica mediante configuración de título y contenido hijo (`PopupConfig`).
  * Cierre desde el botón de cerrar, haciendo clic en el fondo oscuro (*overlay*) o presionando la tecla `Escape`.
* **Formularios, validación y vista ampliada:**
  * **Editar perfil (`EditProfile`):** Actualización de nombre y acerca de mí con datos precargados del usuario actual y validación de campos.
  * **Cambiar foto de perfil (`EditAvatar`):** Actualización del avatar mediante URL válida (`http:` o `https:`).
  * **Nuevo lugar (`NewCard`):** Creación de nuevas tarjetas con validación de título y enlace de imagen.
  * **Vista ampliada de imagen (`ImagePopup`):** Visualización de la fotografía seleccionada junto con su título.
* **Estructura de página (`Header`, `Main`, `Footer`):**
  * Encabezado con logotipo, sección principal con perfil y tarjetas, y pie de página con créditos.

## Stack tecnológico

* **Lenguaje:** TypeScript
* **Biblioteca UI:** React
* **Empaquetador y servidor de desarrollo:** Vite
* **Estilos:** CSS3 modular siguiendo la metodología **BEM** y `Normalize.css`
* **Calidad de código:** ESLint y Prettier

## Estructura del proyecto

```text
web_project_around_react/
├── public/
├── src/
│   ├── assets/
│   ├── blocks/
│   ├── components/
│   │   ├── Footer/
│   │   │   └── Footer.tsx
│   │   ├── Header/
│   │   │   └── Header.tsx
│   │   ├── Main/
│   │   │   ├── Card/
│   │   │   │   └── Card.tsx
│   │   │   ├── Popup/
│   │   │   │   ├── EditAvatar/
│   │   │   │   │   └── EditAvatar.tsx
│   │   │   │   ├── EditProfile/
│   │   │   │   │   └── EditProfile.tsx
│   │   │   │   ├── ImagePopup/
│   │   │   │   │   └── ImagePopup.tsx
│   │   │   │   ├── NewCard/
│   │   │   │   │   └── NewCard.tsx
│   │   │   │   ├── RemoveCard/
│   │   │   │   │   └── RemoveCard.tsx
│   │   │   │   └── Popup.tsx
│   │   │   └── Main.tsx
│   │   └── App.tsx
│   ├── contexts/
│   │   └── CurrentUserContext.ts
│   ├── images/
│   ├── types/
│   │   └── types.ts
│   ├── utils/
│   │   └── Api.ts
│   ├── vendor/
│   │   ├── fonts/
│   │   ├── fonts.css
│   │   └── normalize.css
│   ├── index.css
│   └── main.tsx
├── .gitignore
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vite.config.ts
└── README.md