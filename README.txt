🧭 Plataforma de Gestión de Vacaciones
💻 Proyecto desarrollado por Juan Pablo Bermúdez, Cafa Joaquin
📋 Descripción general

La Plataforma de Gestión de Vacaciones es un sistema web diseñado para optimizar la administración de solicitudes, aprobaciones y control de períodos vacacionales de los empleados dentro de una organización.

El objetivo principal es agilizar los procesos internos y mejorar la planificación de recursos humanos, reemplazando la gestión manual o mediante planillas por una herramienta digital moderna, sencilla y eficaz.

🎯 Objetivo general

Desarrollar una plataforma web que permita administrar de manera eficiente las solicitudes, aprobaciones y control de los períodos vacacionales de los empleados, optimizando los procesos internos de la organización y mejorando la planificación de recursos humanos.

⚙️ Funcionalidades principales

✅ Inicio de sesión con validación en base de datos
✅ Envío de solicitudes de vacaciones mediante formulario
✅ Visualización de solicitudes personales con estado actual
✅ Panel de administración para aprobar o rechazar solicitudes
✅ Base de datos conectada a la nube (Clever Cloud)
✅ Interfaz clara, moderna y responsive

🧩 Tecnologías utilizadas
Capa	Tecnologías
Frontend	HTML5, CSS3, JavaScript
Backend	Node.js, Express
Base de datos	MySQL (Clever Cloud)
Herramientas	Visual Studio Code, Git, GitHub
🗂️ Estructura del proyecto
ProyectoGenTVacaciones/
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── server.js
│   ├── db.js
│   └── routes/
│       ├── auth.js
│       └── solicitudes.js
│
└── README.md

🧠 Arquitectura del sistema
[Usuario]
   ↓ (formulario web)
[Frontend HTML + JS]
   ↓ fetch()
[Servidor Node.js + Express]
   ↓ consultas SQL
[Base de datos MySQL (Clever Cloud)]

🚀 Cómo ejecutar el proyecto
1️⃣ Clonar el repositorio
git clone https://github.com/juampibrmdz/ProyectoGenTVacaciones.git

2️⃣ Instalar dependencias del backend
cd backend
npm install

3️⃣ Iniciar el servidor
node server.js


Servidor activo en http://localhost:4000

4️⃣ Abrir el frontend

Abrir el archivo frontend/login.html en el navegador (o con Live Server).

👤 Roles del sistema

Empleado: carga y consulta solicitudes personales.

Administrador / Jefe: visualiza todas las solicitudes y puede aprobar o rechazar.

📈 Mejoras futuras

🚀 Integración con calendario visual.
🚀 Exportación de reportes (PDF / Excel).
🚀 Sistema de notificaciones por correo.
🚀 Autenticación con JWT y contraseñas encriptadas.
