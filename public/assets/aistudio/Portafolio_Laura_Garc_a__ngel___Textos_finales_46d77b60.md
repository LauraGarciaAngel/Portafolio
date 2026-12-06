# Portafolio · Textos finales

Laura García Ángel · Desarrolladora Fullstack

Textos definitivos por sección, basados en tus README y tu CV 2026. Quité Eventia y el caso de estudio de Disruptive (ya no tienes acceso). Disruptive sí queda en Experiencia, porque está en tu CV como trabajo real. Lo que aún necesita tu dato real está entre **\[corchetes\]**.

## 1. Inicio

**Etiqueta:** Disponible para nuevas oportunidades

**Título:** Laura García Ángel

**Rol:** Desarrolladora Fullstack

**Subtítulo:** con base en Soporte TI e Infraestructura

**Ubicación:** Bello / Medellín · remoto

**Frase corta:** Resolutiva · Resiliente · Eficiente

**Descripción (opcional):** Construyo aplicaciones web de la base de datos a la interfaz, con la mirada de quien primero aprendió a diagnosticar y resolver problemas en soporte.

**Botones:** Descargar CV (PDF) · Ver LinkedIn

## 2. Sobre mí

**Título:** Del soporte a la construcción de soluciones.

Soy Laura García Ángel, desarrolladora Fullstack y tecnóloga en Análisis y Desarrollo de Software (SENA), con base en Soporte TI e infraestructura. Antes de escribir código me tocó resolver los problemas de otros: diagnosticar, llegar a la causa raíz y dejar todo funcionando. Esa mirada es la que hoy llevo a cada aplicación: pensar en quien la va a usar y en qué puede fallar.

He trabajado en el frontend con HTML, CSS, JavaScript y React, y en el backend con Java y Spring Boot, Node.js y Python, siempre con bases de datos relacionales como PostgreSQL. En 2026 trabajé como desarrolladora de software en Disruptive, y actualmente curso el bootcamp Fullstack Java de Generation Colombia, donde mis equipos obtuvieron el **1.er lugar** con Domi y el **3.er lugar** con Rovent.

Busco una oportunidad para seguir aprendiendo y aportar con criterio, resiliencia y trabajo en equipo, bajo metodologías ágiles.

**Formación y recorrido:** CESDE → SENA ADSO → Generation Colombia

**Versión corta (tarjeta del home):**

> Desarrolladora Fullstack que viene del soporte TI. Me interesa entender la causa raíz de los problemas y convertirla en aplicaciones claras, estables y útiles.

## 3. Experiencia

**Título:** Donde aprendí a construir y a resolver.

### Disruptive · Desarrolladora de Software

Febrero 2026 – Agosto 2026

- **Frontend:** diseñé e implementé componentes modulares y responsivos con HTML5, CSS3 y JavaScript, pensados para una navegación fluida y centrada en el usuario.
- **Backend:** desarrollé endpoints RESTful y gestioné la persistencia de datos con consultas optimizadas en PostgreSQL y SQL. Refactoricé la lógica del servidor para reducir la latencia de respuesta.
- **Depuración en producción:** analicé y resolví incidencias críticas mediante pruebas técnicas, cuidando la continuidad del flujo transaccional y la estabilidad del sistema.
- **Herramientas:** Java · Spring Boot · SQL · PostgreSQL · HTML · CSS · JavaScript · Git · Linux · Scrum

### Navitrans · Auxiliar de Soporte de TI

Noviembre 2022 – Julio 2023

- **Gestión de incidencias:** diagnostiqué y resolví requerimientos de hardware, conectividad y software empresarial, cumpliendo los Acuerdos de Nivel de Servicio (SLA).
- **Mantenimiento:** realicé mantenimiento correctivo y preventivo, configuración de sistemas operativos e inducción técnica a usuarios finales para reducir fallas recurrentes.
- **Herramientas:** sistemas de tickets (OTRS/SIGE) · Windows Server · redes LAN/WiFi · Linux · diagnóstico de hardware

### Hackathones · Generation Colombia · Cohorte 15

- 🏆 **1.er lugar · Hackathon Java, con Domi.** Aplicación de consola en Java puro, desarrollada en equipo de 4 personas.
- 🥉 **3.er lugar · Hackathon #1 Frontend (Grupo 10), con Rovent.** Tienda deportiva online, desarrollada en equipo de 4 personas.

### Formación

- **Generation Colombia** · Bootcamp Desarrollador Fullstack Java · en curso
- **SENA, Medellín** · Tecnología en Análisis y Desarrollo de Software (ADSO) · septiembre 2026
- **CESDE, Medellín** · Técnico en Soporte de Sistemas Informáticos · agosto 2023

## 4. Stack

**Título:** Herramientas para construir, entender y resolver.

| Categoría | Tecnologías |
| --- | --- |
| **Backend y datos** | Java, Spring Boot, Node.js, Python, Django, PostgreSQL, SQL |
| **Frontend** | HTML5, CSS3, JavaScript, React, Vite, Tailwind CSS, shadcn/ui, Bootstrap |
| **Soporte e infraestructura** | Linux, Windows Server, Git, Docker (básico), Redes LAN/WiFi |
| **Blandas** | Causa raíz, Resiliencia, Trabajo en equipo, Scrum, Kanban |

## 5. Proyectos

**Título:** Ideas convertidas en aplicaciones, capa a capa.

**Subtítulo:** Selecciona una tarjeta para ver el detalle del proyecto.

### Tarjetas

| Proyecto | Descripción | Rol | Etiquetas |
| --- | --- | --- | --- |
| **Tcnocenter** | E-commerce: del catálogo a la gestión de pedidos. | Desarrollo fullstack | Java · Spring Boot · PostgreSQL |
| **GMSF** | Gestión de gimnasios: membresías, servicios y métricas. | Desarrollo fullstack | React · Node.js · PostgreSQL |
| **Domi** 🏆 | Cotización y asignación automática de domicilios. 1.er lugar en hackathon. | Desarrollo backend (equipo) | Java · POO |
| **Rovent** 🥉 | Tienda deportiva online con carrito persistente. 3.er lugar en hackathon. | Desarrollo frontend (equipo) | HTML · JavaScript · Bootstrap |
| **Lazu** | Planificador personal para organizar el día a día. | Desarrollo fullstack | HTML · JavaScript · Bootstrap |

**Enlace final:** Más proyectos en GitHub

## 6. Proyectos · Ver más

### Tcnocenter · E-commerce de tecnología

**Resumen:** tienda en línea especializada en smartphones, con una experiencia de compra clara y un panel de administración. Se compone de un frontend y una API REST independiente.

**Qué hace**

- **Catálogo:** consulta paginada con filtros y detalle por variantes combinadas (almacenamiento, RAM y color).
- **Carrito:** funciona para usuarios registrados e invitados.
- **Pedidos:** registro de compras con control de stock e historial.
- **Reseñas y contacto:** calificaciones de productos y recepción de mensajes de los visitantes.
- **Administración:** gestión de productos, variantes y pedidos.

**Decisiones técnicas**

- Backend en capas (controller, service, repository) con DTOs y mappers, para separar el contrato de la API de las entidades de la base de datos.
- Manejo centralizado de errores y documentación interactiva con Swagger UI.
- Autenticación con JWT y migraciones de base de datos versionadas.
- Frontend con componentes reutilizables (navbar y footer) y despliegue automático en GitHub Pages con GitHub Actions.

**Trabajo en equipo:** proyecto de 5 personas.

**Mi aporte:** **\[Escribe aquí tus módulos, pantallas o endpoints. Por ejemplo: la página de administración, el catálogo, el carrito…\]**

**Stack:** Java 21, Spring Boot, PostgreSQL, HTML, CSS, JavaScript, Bootstrap

**Enlaces:** Demo · Código frontend · Código backend

### GMSF · Gym Management Software

**Resumen:** sistema web para que un gimnasio gestione sus membresías, servicios y clientes desde un solo lugar, con métricas para tomar decisiones.

**El problema:** muchos gimnasios llevan membresías, reservas y asistencia en hojas de cálculo o procesos manuales. Eso genera errores, renovaciones olvidadas y poca visibilidad del negocio.

**Qué hace**

- **Roles y permisos:** cada usuario accede solo a lo que le corresponde.
- **Usuarios:** administración de accesos y recuperación de contraseña por correo.
- **Membresías:** creación, renovación y seguimiento del estado de cada plan.
- **Servicios:** reserva de clases, asignación de cupos y entrenadores, control de asistencia y horarios.
- **Dashboard:** informes estadísticos y métricas de desempeño en tiempo real.

**Decisiones técnicas:** autenticación con JWT y refresh token, envío de correos por SMTP para la recuperación de contraseña, manejo de concurrencia en las reservas y asignación de cupos, e interfaz con React + Vite, Tailwind CSS y shadcn/ui para componentes consistentes.

**Mi aporte:** **\[Describe tu parte: módulos, endpoints, vistas, base de datos…\]**

**Stack:** React, Vite, Tailwind CSS, shadcn/ui, Node.js, PostgreSQL

**Enlaces:** Demo · Código

### Domi 🏆 · 1.er lugar, Hackathon Java

**Resumen:** aplicación de consola en Java puro para gestionar clientes, repartidores y pedidos de domicilios en Bogotá. Cotiza y asigna automáticamente al repartidor óptimo. Desarrollada en el Hackathon Java de Generation Colombia (Cohorte 15).

**Qué hace**

- Calcula costo y tiempo según la distancia, el tamaño del pedido, la disponibilidad y el clima. La distancia sale del barrio del cliente, no se digita, para evitar inconsistencias.
- **Modo lluvia:** restringe vehículos como la bici y el dron, y aplica un recargo del 20 %.
- Calificación de repartidores con historial de notas y reporte de cierre del día.

**Decisiones técnicas**

- **Polimorfismo:** el servicio le hace las mismas preguntas a cualquier vehículo. Por eso agregar el dron solo requirió una clase nueva, sin tocar la lógica de cotización ni de asignación.
- **Colecciones con intención:** `HashMap` para clientes por cédula (sin duplicados y con búsqueda directa), `HashSet` para barrios con cobertura y `ArrayList` para recorrer repartidores.
- **Reglas en el lugar correcto:** el estado de lluvia vive en el servicio y la restricción de cada vehículo en su propia clase.

**Limitación consciente:** los datos viven en memoria y se pierden al cerrar el programa. Para una segunda sede se usaría una base de datos central compartida.

**Mi aporte:** la aplicación de consola (`Main` y `Menu`), la captura y validación de entradas con `Scanner`, el manejo de excepciones y el reporte de cierre del día.

**Equipo:** Laura García Ángel, Michalle Daniela Muñoz Ortegón, Guido Fernando Majín Ibarra y Jensen Quintero.

**Stack:** Java 21, POO, colecciones

**Enlaces:** Código · Video demo

### Rovent 🥉 · 3.er lugar, Hackathon #1

**Resumen:** tienda deportiva online con interfaz responsiva y un carrito que conserva los productos aunque cierres la página. Desarrollada en el Hackathon #1 (Grupo 10) de Generation Colombia, Cohorte 15.

**Qué hace**

- Catálogo dinámico de artículos deportivos, adaptable a móvil y escritorio.
- Carrito en panel lateral (offcanvas) con gestión de cantidades y cálculo de totales en tiempo real.
- Persistencia del carrito con `localStorage`.
- Maquetación con el sistema de grillas de Bootstrap y estilos propios.

**Decisiones técnicas:** sin backend, usando la Web Storage API para guardar el carrito en el navegador. Eso permitió publicarla directamente en GitHub Pages.

**Equipo:** Leidy Gonzalez, Laura García Ángel, Nicolas Peñuela y Leoneider Gonzalez.

**Stack:** HTML5, CSS3, JavaScript (ES6+), Bootstrap 5.3.3, localStorage, GitHub Pages

**Enlaces:** Demo en vivo · Código

### Lazu · Planificador de tareas

**Resumen:** aplicación web para organizar las tareas del día a día, creada durante el Sprint 1 del bootcamp de desarrollo web. Es mi proyecto de trabajo personal y de práctica de proceso: lo planifiqué en Trello y lo diseñé en Figma antes de programarlo.

**Qué hace**

- Estructura responsiva con HTML5 y Bootstrap 5: encabezado, formulario y lista de tareas.
- Tareas presentadas como tarjetas (cards).
- Validación del formulario con JavaScript y alertas de Bootstrap.

**Decisiones técnicas:** JavaScript vanilla organizado en módulos separados (`app.js`, `taskManager.js` y `ui.js`) para dividir la lógica de las tareas de la interfaz, y una página de pruebas (`tests.html`) para verificar el comportamiento. Publicada en GitHub Pages.

**Mi rol:** autora del proyecto, de punta a punta: planificación, diseño, código y despliegue.

**Stack:** HTML5, CSS3, JavaScript, Bootstrap 5

**Enlaces:** Demo · Código · Figma · Trello

## 7. Contacto

**Título:** ¿Hablamos de tu próximo proyecto o de una oportunidad?

Estoy abierta a oportunidades como desarrolladora Fullstack, en modalidad remota o presencial en Bello/Medellín. Escríbeme y te respondo pronto.

**Botones:** Correo (Copiar: laugarciangel@gmail.com) · LinkedIn · GitHub · WhatsApp

## Notas para ti

- **Eliminados:** Eventia y el caso de estudio de Disruptive. Disruptive queda solo como experiencia laboral, sin enlaces.
- **Procesos Electorales:** tu portafolio actual lo mencionaba, pero no está en tu CV, así que lo quité. Si quieres conservarlo, dime el cargo y las fechas.
- **Lazu:** tu CV lo describe con autenticación y sincronización en tiempo real, pero el README solo muestra el Sprint 1 (frontend). Escribí lo que el README respalda; si ya tiene backend, dime y lo amplío. En la tarjeta cambié las etiquetas a HTML · JavaScript · Bootstrap por eso.
- **Tcnocenter:** tu CV menciona una pasarela de pago que no aparece en los README, así que no la incluí.
- **Pendientes:** "Mi aporte" en Tcnocenter y GMSF, y los enlaces de Demo y Código de cada proyecto.
