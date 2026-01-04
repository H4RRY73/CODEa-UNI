# Sistema de Gestión Minera 

Este proyecto es una solución integral para la gestión y monitoreo de producción minera. Integra un **Backend** robusto en Spring Boot, un **Frontend** en Angular, desplegado en la nube de Google Cloud y scripts de **Data Analytics** en Python.

## Estructura del Proyecto

El repositorio está organizado como un Monorepo con la siguiente estructura:

```text
CODEa-UNI/
├── backend/            # API REST (Spring Boot + Java 21)
├── minera-frontend/    # Dashboard Web (Angular + Bootstrap)
├── scripts/            # Scripts de Migración y Análisis (Python)
├── data/               # Datasets crudos (CSV) para carga inicial
└── sql/                # Scripts SQL para la estructura de la BD
```

---

## Repositorios del Código Fuente

A continuación, encontrarás los enlaces al código fuente de cada componente:

| Componente | Tecnología | Repositorio GitHub |
| :--- | :--- | :--- |
| **Backend** | Spring Boot (Java 21) | https://github.com/H4RRY73/minera-backend |
| **Frontend** | Angular 17+ | https://github.com/H4RRY73/minera-frontend |

> **Nota para Desarrolladores:** Para levantar el proyecto completo en local, asegúrese de clonar ambos repositorios y seguir las instrucciones de instalación.

## Requisitos Previos

Asegúrate de tener instalado lo siguiente en tu entorno local:

* **Java JDK 21**
* **Node.js (v18 o superior)** y Angular CLI (`npm install -g @angular/cli`)
* **Python 3.10+**
* **MySQL** (o acceso a Google Cloud SQL)
* **Git**

---

## Configuración e Instalación

### 1. Base de Datos (MySQL)

Antes de iniciar, debes crear la estructura de la base de datos.

1. Ve a la carpeta `sql/` y localiza el archivo `schema.sql`.
2. Ejecuta el script en tu gestor de base de datos.


### 2. Backend (Spring Boot)

El backend gestiona la seguridad (JWT) y la lógica de negocio.

```bash
cd backend

# 1. Configurar conexión a BD
# Edita src/main/resources/application.properties con tus credenciales
# o define las variables de entorno correspondientes.

# 2. Ejecutar la aplicación
mvn spring-boot:run

```

*El servidor iniciará en: `http://localhost:8080`*

*Documentación API (Swagger): `http://localhost:8080/swagger-ui.html`*

### 3. Frontend (Angular)

El dashboard visualiza los KPIs y permite la gestión de registros.

```bash
cd minera-frontend

# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
ng serve

```

*Abre tu navegador en: `http://localhost:4200`*

### 4. Scripts de Datos (Python)

Scripts ETL para migrar datos desde CSV hacia la nube o realizar análisis.

```bash
cd scripts

# Crear entorno virtual (Recomendado)
python -m venv venv

# Activar entorno
# En Windows:
.\venv\Scripts\activate
# En Mac/Linux:
source venv/bin/activate

# Instalar dependencias
pip install -r requirements.txt

# Ejecutar el analisis 
python minera.py

# Ejecutar migración
python migration_script.py
```

---

## Despliegue en Nube 

Este proyecto está configurado para CI/CD con **Google Cloud Run**.

* **Backend:** Desplegado en Cloud Run (Docker container). Se actualiza automáticamente al hacer push a la rama `deploy`.
* **Base de Datos:** Google Cloud SQL (MySQL).

**URLs de Producción:**

* **API / Swagger:** `https://minera-backend-559508652839.us-central1.run.app/swagger-ui/index.html#`
* **Frontend:** `https://maintenance-dev-43f4b.web.app/`

Credenciales:

* Usuario: `demo-32`
* Contraseña: `demo-23`

---

## Tecnologías Utilizadas

* **Backend:** Java 21, Spring Boot 3, Spring Security (JWT), Hibernate/JPA, Maven.
* **Frontend:** Angular 17+, Bootstrap 5, Chart.js (ng2-charts).
* **Data:** Python, Pandas, SQLAlchemy.
* **Infraestructura:** Google Cloud Platform (Run, SQL, Build).


