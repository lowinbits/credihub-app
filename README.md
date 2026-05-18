# CrediHub

> Sistema de gestión del ciclo de vida de solicitudes de crédito — registro, evaluación y trazabilidad de decisiones.

![Java](https://img.shields.io/badge/Java-21-007396?logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.5-6DB33F?logo=springboot&logoColor=white)
![Angular](https://img.shields.io/badge/Angular-20-DD0031?logo=angular&logoColor=white)
![Ionic](https://img.shields.io/badge/Ionic-8-3880FF?logo=ionic&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?logo=mysql&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)

CrediHub digitaliza el proceso de evaluación crediticia: un analista registra solicitudes de crédito, las filtra por estado y las aprueba o rechaza dejando trazabilidad de cada decisión. Es una aplicación full-stack con un backend REST en Spring Boot y un frontend móvil en Angular + Ionic.

## Tabla de contenidos

- [Características](#características)
- [Arquitectura](#arquitectura)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Requisitos previos](#requisitos-previos)
- [Inicio rápido con Docker](#inicio-rápido-con-docker)
- [Desarrollo local](#desarrollo-local)
- [API REST](#api-rest)
- [Reglas de negocio](#reglas-de-negocio)
- [Decisiones de diseño](#decisiones-de-diseño)
- [Esquema de base de datos](#esquema-de-base-de-datos)
- [Pruebas](#pruebas)

## Características

- **Gestión de solicitudes** — crear, listar, filtrar por estado y consultar el detalle.
- **Flujo de decisión** — aprobar o rechazar con comentario obligatorio; una solicitud finalizada no admite nuevos cambios.
- **Autenticación JWT** — registro, login y protección de los endpoints de negocio.
- **Errores legibles** — respuestas con formato [ProblemDetail (RFC 7807)](https://www.rfc-editor.org/rfc/rfc7807) y mensajes claros en español.
- **Validación en dos capas** — formato en los DTOs, reglas de negocio en la capa de servicio.
- **Documentación interactiva** — Swagger UI con autorización JWT integrada.
- **Listo para contenedores** — todo el stack se levanta con un solo comando.

## Arquitectura

| Capa | Tecnologías |
|------|-------------|
| Backend | Java 21 · Spring Boot 3.5 · Spring Data JPA · Spring Security + JWT · Springdoc OpenAPI |
| Frontend | Angular 20 · Ionic 8 · TypeScript · RxJS |
| Persistencia | MySQL 8 · Hibernate |
| Infraestructura | Docker · Docker Compose · Nginx |

El backend sigue una arquitectura por capas estricta, donde el flujo siempre va hacia abajo: el controller nunca accede directamente al repositorio.

```
Controller  →  Service  →  Repository  →  Entity
  (REST)       (Negocio)     (JPA)        (MySQL)
```

| Capa | Responsabilidad |
|------|-----------------|
| **Controller** | Recibe la petición HTTP, valida el formato y devuelve DTOs con su código de estado. |
| **Service** | Contiene las reglas de negocio y orquesta los repositorios. |
| **Repository** | Acceso a datos mediante Spring Data JPA. |
| **Entity** | Modelo de persistencia mapeado a las tablas MySQL. |

## Estructura del proyecto

```
credihub/
├── backend/credihub-management/      # API REST — Spring Boot
│   ├── src/main/java/com/credihub/management/
│   │   ├── controller/               # Endpoints REST
│   │   ├── service/                  # Lógica de negocio
│   │   ├── repository/               # Acceso a datos (Spring Data JPA)
│   │   ├── entity/                   # Entidades JPA
│   │   ├── dto/                      # Objetos de transferencia (request/response)
│   │   ├── mapper/                   # Conversión Entity ↔ DTO
│   │   ├── exception/                # Manejo centralizado de errores
│   │   ├── security/                 # Filtro, entry point y servicios JWT
│   │   └── config/                   # CORS, OpenAPI y Spring Security
│   ├── src/test/                     # Pruebas unitarias (JUnit 5 + Mockito)
│   └── Dockerfile
├── frontend/credihub-frontend/       # App móvil — Angular + Ionic
│   ├── src/app/
│   │   ├── core/                     # Servicios, guards, interceptores y modelos
│   │   ├── pages/                    # Vistas (autenticación y solicitudes)
│   │   └── shared/                   # Componentes y pipes reutilizables
│   ├── Dockerfile
│   └── nginx.conf
├── docker-compose.yml                # Orquestación de los servicios
└── .env.example                      # Plantilla de variables de entorno
```

## Requisitos previos

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) instalado y en ejecución.
- Una instancia de MySQL 8 accesible (local o remota).

> [!NOTE]
> No se necesitan scripts SQL ni migraciones manuales. Hibernate crea el esquema (`solicitudes_credito` y `users`) automáticamente en el primer arranque mediante `spring.jpa.hibernate.ddl-auto: update`.

## Inicio rápido con Docker

### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd credihub-app
```

### 2. Configurar las variables de entorno

```bash
cp .env.example .env
```

> [!IMPORTANT]
> Edita el archivo `.env` con los datos de tu base de datos MySQL antes de continuar. Sin esta configuración el backend no podrá arrancar.
> Para esta prueba técnica, usa las credenciales de la base de datos MySQL proporcionada en el enunciado.

```env
DB_HOST=<host-mysql>
DB_PORT=3306
DB_USER=<usuario>
DB_PASS=<contraseña>
CORS_ALLOWED_ORIGIN=http://localhost
JWT_SECRET=Y3JlZGlodWItand0LXNlY3JldC1rZXktMjAyNS1wcm9kdWN0aW9u
```

### 3. Construir y levantar el stack

```bash
docker compose up --build
```

> [!TIP]
> El primer build descarga las dependencias de Maven y npm — puede tardar entre 3 y 5 minutos. Las ejecuciones posteriores son casi instantáneas gracias al cacheo de capas de Docker.

El stack está listo cuando los logs del backend muestran `Started CredihubManagementApplication`.

### 4. Acceder a la aplicación

| Servicio | URL |
|----------|-----|
| Frontend | <http://localhost> |
| API backend | <http://localhost:8080> |
| Swagger UI | <http://localhost:8080/swagger-ui.html> |

### 5. Primer uso

1. Abre el frontend y entra a **Crear cuenta** para registrar un analista.
2. Inicia sesión con esas credenciales.
3. Crea una solicitud desde la pestaña **Nueva**.
4. Vuelve a **Solicitudes** para listar, filtrar y aprobar o rechazar.

### Detener el stack

```bash
docker compose down
```

## Desarrollo local

Para ejecutar los servicios sin Docker se necesitan **Java 21**, **Maven 3.9+**, **Node 20+** y **Angular CLI**.

### Backend

Crea el archivo `backend/credihub-management/src/main/resources/application-local.yaml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://<DB_HOST>:3306/Examen?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
    username: <DB_USER>
    password: <DB_PASS>

app:
  cors:
    allowed-origin: http://localhost:4200
  jwt:
    secret: Y3JlZGlodWItand0LXNlY3JldC1rZXktMjAyNS1wcm9kdWN0aW9u
    expiration-ms: 86400000
```

```bash
cd backend/credihub-management
mvn spring-boot:run -Dspring-boot.run.profiles=local
```

### Frontend

```bash
cd frontend/credihub-frontend
npm install
npm run start
```

La aplicación queda disponible en <http://localhost:4200>.

## API REST

La API expone dos grupos de endpoints: **autenticación** (públicos) y **solicitudes** (protegidos con JWT).

> [!TIP]
> Swagger UI (<http://localhost:8080/swagger-ui.html>) incluye el botón **Authorize**: inicia sesión, copia el token, pégalo una vez y podrás probar todos los endpoints protegidos desde el navegador.

### Autenticación

| Método | Endpoint | Descripción | Éxito |
|--------|----------|-------------|-------|
| `POST` | `/api/auth/register` | Registrar un analista | `201` |
| `POST` | `/api/auth/login` | Iniciar sesión y obtener el token JWT | `200` |

**Registro** — `POST /api/auth/register`

```json
{
  "username": "analista",
  "password": "secreto123"
}
```

```json
// 201 Created
{
  "token": "eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhbmFsaXN0YSIsImlhdCI6MTc..."
}
```

**Login** — `POST /api/auth/login` recibe el mismo cuerpo y devuelve `200 OK` con el token.

### Solicitudes de crédito

> [!NOTE]
> Todos los endpoints de solicitudes requieren el header `Authorization: Bearer <token>`.

| Método | Endpoint | Descripción | Éxito |
|--------|----------|-------------|-------|
| `GET` | `/api/v1/applications` | Listar solicitudes (filtro `?status=` y paginación `?page=&size=`) | `200` |
| `GET` | `/api/v1/applications/{id}` | Consultar el detalle de una solicitud | `200` |
| `POST` | `/api/v1/applications` | Crear una solicitud | `201` |
| `PATCH` | `/api/v1/applications/{id}/status` | Aprobar o rechazar una solicitud | `200` |

**Crear** — `POST /api/v1/applications`

```json
{
  "cedula": "8-888-8888",
  "monto": 15000,
  "plazoMeses": 24
}
```

```json
// 201 Created
{
  "id": 1,
  "cedula": "8-888-8888",
  "monto": 15000.0,
  "plazoMeses": 24,
  "estado": "PENDING",
  "comentario": null,
  "creadoEn": "2026-05-18T10:30:00",
  "actualizadoEn": "2026-05-18T10:30:00"
}
```

**Listar** — `GET /api/v1/applications?status=PENDING&page=0&size=10`

```json
// 200 OK — respuesta paginada, ordenada por fecha de creación descendente
{
  "content": [
    { "id": 1, "cedula": "8-888-8888", "monto": 15000.0, "plazoMeses": 24, "estado": "PENDING", "comentario": null, "creadoEn": "2026-05-18T10:30:00", "actualizadoEn": "2026-05-18T10:30:00" }
  ],
  "totalElements": 1,
  "totalPages": 1,
  "number": 0,
  "size": 10
}
```

**Cambiar estado** — `PATCH /api/v1/applications/1/status`

```json
{
  "nuevoEstado": "APPROVED",
  "comentario": "Cliente con buen historial crediticio y capacidad de pago verificada."
}
```

```json
// 200 OK
{
  "id": 1,
  "cedula": "8-888-8888",
  "monto": 15000.0,
  "plazoMeses": 24,
  "estado": "APPROVED",
  "comentario": "Cliente con buen historial crediticio y capacidad de pago verificada.",
  "creadoEn": "2026-05-18T10:30:00",
  "actualizadoEn": "2026-05-18T10:35:00"
}
```

### Formato de errores

Todos los errores se devuelven en formato **ProblemDetail (RFC 7807)** con mensajes legibles. Nunca se exponen stack traces al cliente.

Las validaciones de campos devuelven la lista de errores en la propiedad `errores`:

```json
// 400 Bad Request
{
  "type": "about:blank",
  "title": "Error de validación",
  "status": 400,
  "instance": "/api/v1/applications",
  "errores": [
    "El monto mínimo es $500",
    "El plazo mínimo es 6 meses"
  ]
}
```

El resto de errores usa el campo `detail`:

```json
// 409 Conflict
{
  "type": "about:blank",
  "title": "Regla de negocio violada",
  "status": 409,
  "detail": "No se puede modificar una solicitud con estado APPROVED",
  "instance": "/api/v1/applications/1/status"
}
```

| Código | Significado | Cuándo ocurre |
|--------|-------------|---------------|
| `400` | Petición inválida | Campos fuera de rango, estado inexistente o cuerpo JSON malformado |
| `401` | No autenticado | Token ausente, inválido o expirado; credenciales incorrectas |
| `404` | No encontrado | Solicitud con `id` inexistente |
| `409` | Conflicto | Cambiar una solicitud ya finalizada; usuario ya registrado |
| `500` | Error interno | Error inesperado — se devuelve un mensaje genérico, sin detalles internos |

## Reglas de negocio

| Regla | Restricción |
|-------|-------------|
| Monto | Mínimo **\$500**, máximo **\$50,000** |
| Plazo | Mínimo **6 meses**, máximo **60 meses** |
| Cédula | Obligatoria, no puede estar vacía |
| Estado inicial | Toda solicitud nace en `PENDING` (asignado automáticamente) |
| Comentario | Obligatorio al aprobar o rechazar |

El estado de una solicitud sigue una máquina de estados estricta: solo las solicitudes `PENDING` pueden transicionar, y `APPROVED`/`REJECTED` son estados finales.

```
                  aprobar
   PENDING ───────────────────►  APPROVED   (estado final)
      │
      └───────────────────────►  REJECTED   (estado final)
                  rechazar
```

## Decisiones de diseño

- **Versionado de la API (`/api/v1`)** — permite evolucionar la API e introducir cambios incompatibles sin romper a los clientes existentes.
- **`PATCH` para el cambio de estado** — cambiar el estado es una modificación *parcial* del recurso; `PATCH` es semánticamente correcto frente a `PUT` (reemplazo total). El sub-recurso `/status` deja explícito qué se modifica.
- **Errores con ProblemDetail (RFC 7807)** — formato estándar de la industria. Cada error llega al cliente con `title`, `status` y un mensaje legible; los stack traces nunca se exponen.
- **Validación en dos capas** — el formato y los rangos se validan en los DTOs con Bean Validation; las reglas de negocio (transiciones de estado) viven en la capa de servicio.
- **Arquitectura por capas** — separación estricta Controller → Service → Repository. Aísla la lógica de negocio y la hace testeable de forma independiente.
- **DTOs desacoplados de las entidades** — la API expone `record` inmutables, no entidades JPA; el contrato público no queda atado al modelo de persistencia.
- **Autenticación JWT stateless** — el servidor no guarda estado de sesión; el token se valida en cada petición, lo que permite escalar horizontalmente.
- **Paginación en el listado** — `GET /api/v1/applications` devuelve resultados paginados y ordenados por fecha, evitando exponer la tabla completa en una sola respuesta.

## Esquema de base de datos

Hibernate crea el esquema automáticamente en el primer arranque (`ddl-auto: update`). Las tablas resultantes son:

```sql
CREATE TABLE solicitudes_credito (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    cedula      VARCHAR(20)  NOT NULL,
    monto       FLOAT        NOT NULL,
    plazo_meses INT          NOT NULL,
    estado      VARCHAR(20)  NOT NULL DEFAULT 'PENDING',
    comentario  TEXT,
    created_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE users (
    id              INT AUTO_INCREMENT PRIMARY KEY,
    username        VARCHAR(50)  NOT NULL UNIQUE,
    hashed_password VARCHAR(255) NOT NULL
);
```

## Pruebas

```bash
cd backend/credihub-management
mvn test
```

La suite de backend incluye **11 pruebas unitarias** (JUnit 5 + Mockito) sobre la capa de servicio, con foco en las reglas de negocio: validación de monto y plazo, filtrado por estado, y la regla de transición que impide modificar una solicitud ya finalizada.

El frontend incluye además specs de Jasmine/Karma para componentes, servicios y pipes.
