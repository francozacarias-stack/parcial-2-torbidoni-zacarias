Obtuvimos la información de las recetas de:

https://github.com/xlabsinc/global-recipes/tree/main/recipes

Alumnos: Chiara Torbidoni y Franco Zacarias
Carrera: Diseño Web
Comisión: DWM4AP
Cuatrimestre: 4to
Año: 2026
Profesor: Victor Villafañe

# Recetas de Asia — Proyecto Full Stack MERN

Aplicación web Full Stack desarrollada con el stack **MERN** (MongoDB, Express, React y Node.js) para la gestión y exploración de recetas tradicionales asiáticas y sus chefs referentes.

---

## De qué trata el proyecto

**Recetas de Asia** permite a los usuarios registrarse, iniciar sesión y explorar un catálogo de platos típicos de distintos países asiáticos (India, Japón, Tailandia, China, Vietnam y Corea del Sur) junto con un directorio de chefs internacionales.

El sistema cuenta con **autenticación basada en JWT (JSON Web Tokens)**, **encriptación de contraseñas con bcrypt** y **control de acceso por roles** (`user`, `admin` y `superadmin`):

* **`user` (Usuario estándar):** Puede navegar, filtrar por país, tipo de dieta, dificultad, buscar platos por nombre, paginar resultados y consultar el detalle de recetas y chefs.
* **`admin` (Administrador):** Posee todos los permisos de lectura más las operaciones de creación, edición y eliminación (CRUD) de recetas y alta de chefs.
* **`superadmin` (Superadministrador):** Posee control total del sistema, incluyendo un panel de gestión de usuarios para asignar y modificar roles.

---

## Tecnologías Utilizadas

### Backend (`back/`)
* **Node.js** & **Express.js** (API REST desacoplada)
* **MongoDB** & **Mongoose / Driver nativo** (Base de datos NoSQL)
* **JSON Web Token (`jsonwebtoken`)** para autenticación stateless
* **Bcrypt** para encriptación de contraseñas
* **Yup** para validación de esquemas y datos de entrada
* **Dotenv** & **CORS**

### Frontend (`front/`)
* **React 19** con **Vite** (Componentes funcionales y Hooks: `useState`, `useEffect`, `useContext`)
* **React Router** (`createBrowserRouter` y rutas protegidas por sesión y rol)
* **Context API** (`SessionContext`) para el manejo del estado global de autenticación
* **Bootstrap 5.3.8** & **Bootstrap Icons** para la interfaz responsiva
* **React Toastify** para notificaciones en pantalla

---

## Estructura del Proyecto

```text
parcial-1-torbidoni-zacarias-main/
├── back/                         # API REST en Node.js + Express
│   ├── api/
│   │   ├── controllers/          # Controladores de recetas, chefs y usuarios
│   │   └── routes/               # Definición de endpoints de la API
│   ├── middlewares/              # Autenticación JWT, validación de roles y esquemas
│   ├── schemas/                  # Esquemas de validación (Yup)
│   ├── services/                 # Lógica de negocio y consultas a MongoDB
│   ├── .env                      # Variables de entorno del servidor
│   └── main.js                   # Punto de entrada del Backend
│
├── front/                        # Aplicación SPA en React + Vite
│   ├── public/
│   │   └── img/                  # Recursos gráficos e imágenes de platos y chefs
│   ├── src/
│   │   ├── components/           # Layout, Navbar y ProtectedRoute
│   │   ├── context/              # SessionContext (estado global de usuario y token)
│   │   ├── pages/                # Vistas (Home, Login, Register, Recetas, Chefs, Usuarios, CRUD)
│   │   ├── services/             # Servicios desacoplados para consumo de la API REST
│   │   └── main.jsx              # Configuración de rutas y punto de entrada de React
│   └── .env.development          # Variables de entorno del cliente
│
└── README.md                     # Documentación general del proyecto

```

---

## Requisitos Previos

* **Node.js** (v18 o superior recomendado)
* **npm**
* Acceso a una instancia de **MongoDB** (local o MongoDB Atlas)

---

## Configuración de Variables de Entorno

Antes de iniciar los servidores, asegurarse de contar con los archivos de variables de entorno correspondientes (entregados por separado según consigna):

### 1. Backend (`back/.env`)

    PORT=3333
    MONGO_URI=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/<nombre_db>
    JWT_SECRET=<tu_clave_secreta_jwt>

### 2. Frontend (`front/.env.development`)

    VITE_API_URL=http://localhost:3333/api

---

## Cómo Levantar el Proyecto

Se deben ejecutar el Backend y el Frontend en **dos terminales separadas**.

### 1. Levantar el Backend (API REST)

    cd back
    npm install
    node main.js

El servidor quedará escuchando en `http://localhost:3333`.

### 2. Levantar el Frontend (React + Vite)

    cd front
    npm install
    npm run dev

La aplicación web quedará disponible en `http://localhost:5173`.

---

## Principales Endpoints de la API

### Usuarios y Autenticación (`/api/usuarios`)
* `POST /api/usuarios` — Registro de nuevo usuario (contraseña encriptada).
* `POST /api/usuarios/login` — Inicio de sesión y generación de token JWT.
* `GET /api/usuarios` — Listado de usuarios (requiere rol `superadmin`).
* `PATCH /api/usuarios/:id/rol` — Asignación de rol a un usuario (requiere rol `superadmin`).

### Recetas (`/api/recetas`)
* `GET /api/recetas` — Listado paginado con filtros (`country`, `type`, `difficulty`, `plato`, `page`).
* `GET /api/recetas/:id` — Detalle de una receta específica.
* `POST /api/recetas` — Creación de nueva receta (requiere rol `admin` o `superadmin`).
* `PATCH /api/recetas/:id` — Edición de receta existente (requiere rol `admin` o `superadmin`).
* `DELETE /api/recetas/:id` — Eliminación de receta (requiere rol `admin` o `superadmin`).

### Chefs (`/api/chefs`)
* `GET /api/chefs` — Listado de todos los chefs.
* `POST /api/chefs` — Alta de un nuevo chef (requiere rol `admin` o `superadmin`).