# Cupo — Prueba Técnica de Análisis y Diseño de Sistemas

Plataforma que permite a empresas prestadoras de servicios generar citas con cupos limitados, para que sus clientes (solicitantes) puedan reservarlos.

## Tecnologías utilizadas

- **Backend:** Node.js, Express, Sequelize (ORM), PostgreSQL, JWT, bcryptjs
- **Frontend:** Vue 3, Vite, Tailwind CSS, Pinia, Vue Router, Axios

## Estructura del repositorio

```
.
├── backend/            # API REST (Node.js + Express + PostgreSQL)
└── prueba_tecnica/     # Aplicación web (Vue 3 + Tailwind)
```

---

## Requisitos previos

Antes de empezar, asegúrate de tener instalado:

- [Node.js](https://nodejs.org/) v18 o superior
- [PostgreSQL](https://www.postgresql.org/download/) v14 o superior (con el servicio corriendo)
- npm (viene incluido con Node.js)

---

## 1. Backend

### 1.1. Instalar dependencias

```bash
cd backend
npm install
```

### 1.2. Crear la base de datos

Con PostgreSQL corriendo, crea una base de datos vacía llamada `prueba_tecnica` (puedes usar pgAdmin o la consola `psql`):

```sql
CREATE DATABASE prueba_tecnica;
```

### 1.3. Configurar variables de entorno

Crea un archivo `.env` en la carpeta `backend/` (usa `.env.example` como referencia) con este contenido, ajustando tu usuario y contraseña de PostgreSQL:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=prueba_tecnica
DB_USER=postgres
DB_PASSWORD=tu_clave_postgres
JWT_SECRET=una_clave_secreta_larga_y_segura
```

### 1.4. Ejecutar el servidor

```bash
npm run dev
```

El backend queda disponible en `http://localhost:3000`. Al iniciar, Sequelize sincroniza automáticamente los modelos y crea las tablas necesarias en la base de datos (no se necesita ejecutar ningún script SQL manual).

Puedes verificar que está funcionando entrando a `http://localhost:3000/api/health`.

---

## 2. Frontend

### 2.1. Instalar dependencias

En otra terminal:

```bash
cd prueba_tecnica
npm install
```

### 2.2. Ejecutar la aplicación

```bash
npm run dev
```

El frontend queda disponible en `http://localhost:5173`. Asegúrate de que el backend (paso 1) esté corriendo al mismo tiempo, ya que el frontend consume su API en `http://localhost:3000/api`.

---

## 3. Flujo de uso

1. Regístrate en `/registro` — al finalizar, se te muestra tu **código de usuario** (guárdalo).
2. Inicia sesión en `/login`.
3. En `/perfil`, elige si quieres operar como **prestador**, **solicitante**, o ambos.
4. **Como prestador:** crea citas con cupos limitados (la fecha no puede ser el mismo día de creación). Tu código de prestador se muestra en tu panel, para compartirlo con tus clientes.
5. **Como solicitante:** suscríbete a un prestador usando su código, consulta sus citas disponibles, y toma cupo (no se puede tomar más de un cupo por cita).

---

## 4. Endpoints del backend

| Método | Ruta | Protección | Descripción |
|---|---|---|---|
| POST | `/api/auth/registrar` | Pública | Registrar usuario |
| POST | `/api/auth/login` | Pública | Iniciar sesión |
| GET | `/api/auth/me` | Autenticado | Obtener perfil y roles del usuario actual |
| POST | `/api/perfil/asignar` | Autenticado | Asignar perfil prestador/solicitante |
| POST | `/api/citas` | Prestador | Crear cita |
| GET | `/api/citas` | Autenticado | Listar todas las citas |
| GET | `/api/citas/mias` | Prestador | Citas creadas por el usuario logueado |
| GET | `/api/citas/disponibles` | Solicitante | Citas de prestadores a los que está suscrito |
| DELETE | `/api/citas/:cod` | Prestador (dueño) | Eliminar una cita propia |
| POST | `/api/suscripciones` | Solicitante | Suscribirse a un prestador |
| GET | `/api/suscripciones` | Solicitante | Ver prestadores a los que está suscrito |
| POST | `/api/cupos` | Solicitante | Asignar cupo a una cita |
| GET | `/api/cupos/cita/:cod_cita` | Prestador (dueño) | Ver quién tomó cupo en una cita |
| GET | `/api/cupos/mios` | Solicitante | Ver mis cupos tomados |

Las rutas protegidas requieren el header `Authorization: Bearer <token>`, obtenido al iniciar sesión.

---

## 5. Reglas de negocio implementadas

- Un usuario puede tener perfil de **prestador**, **solicitante**, o ambos.
- La fecha de una cita **no puede ser del mismo día** en que se crea.
- Un solicitante debe estar **suscrito** a un prestador antes de poder tomar cupo en sus citas.
- Un solicitante **no puede tomar más de un cupo** en la misma cita (garantizado tanto por lógica de aplicación como por una restricción única a nivel de base de datos, dentro de una transacción con bloqueo de fila para evitar condiciones de carrera).
