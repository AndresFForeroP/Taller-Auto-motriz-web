# 🚗 **AutoTallerManager | Interfaz de Usuario (Frontend)**

## 🛠️ **Descripción del Proyecto**
Este repositorio contiene la **Interfaz de Usuario (Frontend)** del Sistema de Gestión de Taller Automotriz **AutoTallerManager**.  
Su función principal es ofrecer una aplicación web **moderna, rápida y responsiva** que consume la API RESTful del backend.

El objetivo es brindar a **Administradores, Mecánicos y Recepcionistas** una experiencia fluida para gestionar:

- 👨🔧 Clientes y vehículos  
- 🧾 Órdenes de servicio  
- ⚙️ Inventario de repuestos  
- 💰 Facturación en tiempo real  

---

## 👥 **Integrantes del Equipo**

| Rol | Nombre |
|------|--------|
| 👑 Líder del Proyecto | **Andres Forero** |
| 👩💻 Desarrolladora | **Hadassa Galindo** |
| 🧠 Desarrollador | **Héctor Mejía** |
| 🧰 Desarrollador | **Juan Crispin** |

---

## 🚀 **Tecnologías Clave**

El frontend está construido con un stack moderno para garantizar **agilidad, rendimiento y mantenibilidad.**

| Categoría | Tecnología / Herramienta | Uso Principal |
|------------|--------------------------|----------------|
| 🧩 **Framework** | HTML5, CSS3, JavaScript (Vanilla) | Estructura, lógica de negocio y manipulación del DOM |
| ⚡ **Tooling** | **Vite** | Entorno de desarrollo ultrarrápido y empaquetador de módulos |
| 🎨 **Estilos** | **Tailwind CSS** | Framework utilitario CSS para diseño modular y responsivo |
| 💬 **UX/UI** | **SweetAlert2** | Alertas, confirmaciones y mensajes modales modernos |
| 🔗 **Datos** | **Fetch API / Async–Await** | Consumo eficiente de la API RESTful del backend |

---

## 🌐 **Conexión con el Backend**

El frontend se comunica con el backend **AutoTallerManager (ASP.NET Core)** bajo el siguiente esquema:

- 🔄 **API RESTful:** Todas las operaciones CRUD se realizan mediante endpoints RESTful.  
- 🔐 **Autenticación JWT:** El frontend maneja el inicio de sesión y almacena el token JWT emitido por el backend, aplicando **autorización por roles** (Admin, Mecánico, Recepcionista).  
- 📱 **Diseño Responsivo:** Basado en **Tailwind CSS**, optimizado para móviles, tablets y escritorios.

---

## ✨ **Funcionalidades Destacadas**

| Módulo | Descripción |
|--------|-------------|
| 🔑 **Autenticación** | Formulario de login con manejo de errores y redirección por rol |
| 👨🔧 **Gestión de Datos** | CRUD de clientes, vehículos y repuestos |
| 🧾 **Órdenes de Servicio** | Crear órdenes, asignar mecánicos, actualizar estados |
| 🧱 **Inventario** | Gestión de stock con alertas visuales en tiempo real |
| 💳 **Facturación** | Generación de facturas a partir de órdenes completadas |
| 💬 **UX/UI Mejorado** | SweetAlert2 para confirmaciones y notificaciones elegantes |

---

## 🔄 **Control de Versiones (Gitflow)**

Para la colaboración del equipo, se aplica el modelo **Gitflow**, que facilita el desarrollo paralelo, integración y despliegues estables.

| Rama | Propósito |
|-------|------------|
| **main** | Código estable listo para producción |
| **develop** | Rama base para integrar nuevas funcionalidades |
| **feature/*** | Desarrollo de nuevas funcionalidades o historias de usuario |
| **release/*** | Preparación de versiones próximas al despliegue |
| **hotfix/*** | Corrección de errores críticos en producción |

> 🧠 *Tip:* Cada commit debe seguir la convención **Conventional Commits** (por ejemplo: `✨ feat: agregar pantalla de órdenes de servicio`).

---

## ⚙️ **Configuración y Puesta en Marcha**

### 📋 **Prerrequisitos**
- Tener **Node.js** y **npm** (o **yarn/pnpm**) instalados.  
- Asegurar que el **Backend AutoTallerManager** esté ejecutándose (por defecto en `http://localhost:5000` o la URL configurada).

### 🚀 **Instrucciones**
```bash
# 1️⃣ Clonar el repositorio
git clone https://github.com/AndresFForeroP/Taller-Auto-motriz-web.git

# 2️⃣ Entrar al directorio
cd AutoTallerManager-Frontend

# 3️⃣ Instalar dependencias
npm install

# 4️⃣ Ejecutar en modo desarrollo
npm run dev