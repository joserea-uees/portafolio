/**
 * data.js
 * ------------------------------------------------------------------
 * Toda la información de proyectos y tecnologías vive aquí.
 * Para agregar un proyecto nuevo, copia un objeto del array PROJECTS
 * y cambia sus valores. No es necesario tocar ningún otro archivo.
 *
 * Estructura de un proyecto:
 * {
 *   id:            string único, se usa en la URL (proyecto.html?id=...)
 *   title:         nombre del proyecto
 *   description:   descripción corta (para la tarjeta)
 *   category:      "university" | "personal"
 *   featured:      true | false  -> los destacados aparecen primero
 *   technologies:  array de strings, deben existir en TECHNOLOGIES más abajo
 *   image:         ruta a una imagen/thumbnail (usa un placeholder si no tienes una)
 *   video:         (opcional) ruta a un video para la vista de detalle
 *   github:        link al repositorio
 *   demo:          (opcional) link a una demo en vivo
 *   problem:       qué problema buscaba resolver
 *   solution:      cómo lo resolviste
 *   features:      array de strings con las características principales
 *   role:          tu participación en el proyecto
 *   learned:       qué aprendiste
 * }
 * ------------------------------------------------------------------
 * Proyectos universitarios y personales.
 * ------------------------------------------------------------------
 */

const PROJECTS = [
  {
    "id": "pulsotek-recaudaciones",
    "title": "Pulsotek — Recaudaciones e Imprenta",
    "description": "Aplicación web desarrollada con React para la Cámara de Comercio de Samborondón — Pulsotek, orientada a la administración de recaudaciones, servicios, productos y pedidos de imprenta.",
    "category": "professional",
    "featured": true,
    "technologies": [
      "React"
    ],
    "image": "assets/projects/pulsotek-recaudaciones.png",
    "imageAlt": "Pantalla de inicio de sesión de la plataforma Recaudaciones e Imprenta de Pulsotek",
    "imageCaption": "Acceso a la plataforma operativa Recaudaciones e Imprenta de Pulsotek.",
    "github": "",
    "demo": "",
    "problem": "La organización necesitaba una plataforma para centralizar la administración de recaudaciones y las operaciones relacionadas con servicios, productos y pedidos de imprenta.",
    "solution": "Desarrollé una aplicación web con React para reunir estas operaciones en una misma interfaz, con una pantalla de acceso para el personal.",
    "features": [
      "Interfaz desarrollada con React.",
      "Pantalla de inicio de sesión con usuario y contraseña.",
      "Plataforma orientada a recaudaciones, servicios, productos y pedidos de imprenta."
    ],
    "role": "Desarrollo web con React para la Cámara de Comercio de Samborondón — Pulsotek.",
    "learned": "Aplicación de React en un proyecto empresarial y organización de una interfaz en torno a los procesos de la organización."
  },
  {
    "id": "vitestory-frontend",
    "title": "ViteStory — Historia clínica digital",
    "description": "Frontend de historia clínica digital con sitio informativo, acceso por organización y gestión de pacientes, antecedentes y alergias. Desarrollado con React y TypeScript e integrado con una API REST.",
    "category": "personal",
    "featured": true,
    "technologies": [
      "React",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "CSS",
      "Vite",
      "Zod"
    ],
    "image": "assets/projects/vitestory-acceso.png",
    "imageAlt": "Pantalla de acceso de ViteStory con fondo verde, hélice de ADN y formulario de usuario institucional y contraseña",
    "imageCaption": "Pantalla de inicio de sesión de ViteStory, con acceso mediante usuario institucional y contraseña.",
    "github": "",
    "githubPending": true,
    "demo": "https://vitestory-historia-clinica.firebaseapp.com/",
    "problem": "El equipo de un consultorio necesita encontrar pacientes y consultar sus antecedentes y alergias dentro de la organización correspondiente. La interfaz debe respetar los permisos del personal y evitar que una edición sobrescriba cambios clínicos realizados por otra persona.",
    "solution": "Desarrollé un frontend con React y TypeScript que integra un home informativo y el acceso al sistema clínico. Consume una API REST con sesión por cookies, selección de organización y permisos por rol. Los formularios validan los datos y conservan el borrador cuando se detecta un conflicto, con una comparación del registro actual antes de continuar.",
    "features": [
      "Home informativo con secciones de funciones, beneficios y contacto, imágenes locales, animaciones y diseño adaptable.",
      "Inicio, restauración y cierre de sesión con cookies y protección CSRF, sin almacenar datos clínicos en el navegador.",
      "Selección de organización y acceso según rol: médico, asistente o administrador.",
      "Búsqueda de pacientes desde dos caracteres, espera de 400 ms, cancelación de consultas anteriores y paginación por cursor.",
      "Registro manual, edición demográfica y consulta de la ficha del paciente.",
      "Gestión de antecedentes y alergias para médicos, con fecha clínica, autoría, estados y correcciones motivadas.",
      "Control de versión para registros clínicos y comparación de conflictos sin perder el borrador.",
      "Formularios validados con Zod, estados de carga y error, navegación por teclado y aviso de cambios sin guardar."
    ],
    "role": "Proyecto personal: desarrollo del frontend clínico, integración del home de ViteStory, diseño de acceso, formularios y pantallas de pacientes, conexión con la API REST y pruebas del cliente HTTP.",
    "learned": "Integración de React y TypeScript con una API REST basada en cookies y CSRF, validación con Zod y control de permisos por organización. Profundicé en cancelación de solicitudes, manejo de conflictos de edición, protección de borradores y composición de interfaces adaptables con estilos aislados para el home."
  },
  {
    "id": "spare-frontend",
    "title": "SPARE — Frontend",
    "description": "Interfaz web de planificación académica y reservas de espacios. Aprobaciones, notificaciones y reportes conectados a una API REST.",
    "category": "university",
    "featured": true,
    "technologies": [
      "Angular",
      "TypeScript",
      "Tailwind CSS",
      "RxJS",
      "Chart.js",
      "SheetJS",
      "jsPDF"
    ],
    "image": "assets/projects/spare-frontend.png",
    "imageAlt": "Panel general de SPARE, sistema de planificación académica y reservas de espacios",
    "imageCaption": "Vista general de la aplicación SPARE. Proyecto académico colaborativo de la UEES.",
    "github": "https://github.com/uees-ucom351-po2-2026/spare-frontend",
    "demo": "",
    "problem": "La gestión académica y las reservas requieren consultar solicitudes, conocer su estado y registrar decisiones con información clara. Los usuarios necesitan una interfaz que facilite ese seguimiento y permita consultar reportes desde un mismo lugar.",
    "solution": "Participé en la interfaz de los módulos del Grupo 5 y su integración con servicios HTTP. La aplicación permite filtrar solicitudes, consultar el detalle y el historial, confirmar decisiones y mostrar el motivo cuando una operación no se puede guardar.",
    "features": [
      "Bandeja con filtros por tipo, estado y fechas.",
      "Aprobación, rechazo y solicitud de cambios con modales de confirmación.",
      "Mensajes de error y cierre del detalle únicamente después de guardar correctamente.",
      "Consulta de historial y notificaciones.",
      "Cinco reportes con gráficos y exportación a Excel y PDF.",
      "Adaptadores HTTP con autenticación JWT y configuración para API o mocks."
    ],
    "role": "Proyecto académico colaborativo de la UEES. Participación en aprobaciones y reportería del Grupo 5, ajustes de interfaz e integración del frontend con la API de Reportería.",
    "learned": "Integración de aplicaciones Angular con APIs REST, manejo de operaciones asíncronas con RxJS y actualización de pantallas a partir de respuestas del servidor. También reforcé el diseño de confirmaciones y mensajes de error para acciones de aprobación."
  },
  {
    "id": "spare-api-reporteria",
    "title": "SPARE API Reportería",
    "description": "Backend del Grupo 5 para flujos de aprobación, notificaciones, cinco reportes y exportaciones SIAC con bitácora persistente.",
    "category": "university",
    "featured": true,
    "technologies": [
      "NestJS",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "TypeORM",
      "JWT",
      "Swagger",
      "Docker",
      "Vitest",
      "Supertest",
      "Bruno"
    ],
    "image": "assets/projects/spare-api-reporteria.jpg",
    "imageAlt": "Documentación Swagger de SPARE API Reportería con endpoints de reportes y aprobaciones",
    "imageCaption": "Documentación real de la API en Swagger, capturada en el entorno local de pruebas de G5.",
    "github": "https://github.com/uees-ucom351-po2-2026/spare-api-reporteria",
    "demo": "",
    "problem": "El sistema necesita centralizar las solicitudes y decisiones de aprobación, mantener su historial y ofrecer reportes y exportaciones con controles de acceso. Las decisiones también requieren validaciones para evitar operaciones duplicadas o incompatibles.",
    "solution": "Desarrollamos un servicio REST con NestJS y PostgreSQL, con flujos por niveles, permisos, transacciones y control de concurrencia. El backend expone consultas de reportes y generación de archivos SIAC, documenta sus contratos con Swagger y conserva las exportaciones en una bitácora.",
    "features": [
      "CRUD y activación de flujos de aprobación por niveles.",
      "Envío, consulta y seguimiento de solicitudes e historial.",
      "Aprobación, rechazo y solicitud de cambios con permisos y control de versión.",
      "Notificaciones asociadas a solicitudes y niveles.",
      "Cinco reportes con filtros y alcance por rol.",
      "Exportación SIAC en JSON y CSV con registro persistente.",
      "Migraciones y seeds, documentación Swagger y colección Bruno.",
      "35 pruebas aprobadas en el entorno de prueba con PostgreSQL y servicios externos simulados."
    ],
    "role": "Desarrollo colaborativo del backend del Grupo 5 y su integración con el frontend, con trabajo en contratos HTTP, configuración, validación y documentación técnica.",
    "learned": "Diseño de APIs con NestJS, persistencia mediante TypeORM, autenticación JWT y validación de permisos. Profundicé en transacciones, concurrencia y pruebas HTTP, además de documentar contratos para una arquitectura de servicios."
  },
  {
    "id": "oncogastro",
    "title": "ONCOGASTRO — Sitio web médico",
    "description": "Sitio informativo de un centro médico especializado en salud digestiva y cirugía oncológica. Presenta especialidades, equipo médico y canales de contacto.",
    "category": "personal",
    "featured": true,
    "technologies": ["React", "TypeScript", "Tailwind CSS", "Vite", "Firebase Hosting"],
    "image": "assets/projects/oncogastro.png",
    "imageAlt": "Página de inicio de ONCOGASTRO con especialidades de salud digestiva y cirugía oncológica",
    "github": "https://github.com/joserea-uees/oncogastro",
    "demo": "https://oncogastro.web.app",
    "problem": "El centro médico necesita presentar sus especialidades y su equipo en un espacio claro, donde las personas puedan consultar información y encontrar los canales de contacto desde el celular o la computadora.",
    "solution": "Desarrollé un sitio informativo con React y TypeScript, organizado en componentes y secciones reutilizables. Separé los datos de especialidades, profesionales y contacto de la interfaz para facilitar su actualización, y configuré la publicación en Firebase Hosting.",
    "features": [
      "Presentación de gastroenterología, cirugía general, laparoscópica y oncológica.",
      "Sección de equipo médico con formación y perfiles profesionales.",
      "Páginas de procedimientos por especialidad, preparadas para incorporar galerías.",
      "Canales de contacto y acceso a WhatsApp al configurar el número de citas.",
      "Diseño adaptable, navegación por secciones y enlace para saltar al contenido.",
      "Aviso de privacidad en una ventana modal.",
      "Despliegue en Firebase Hosting con rutas para las páginas de procedimientos."
    ],
    "role": "Proyecto personal: desarrollo del frontend, diseño de la interfaz, organización del contenido y configuración de Firebase Hosting.",
    "learned": "Desarrollo de interfaces con React y TypeScript, composición de componentes y separación de datos y presentación. También reforcé el diseño adaptable, la accesibilidad de navegación y la configuración de rutas para desplegar un sitio con Vite y Firebase Hosting."
  },
  {
    "id": "portafolio",
    "title": "Portafolio personal",
    "description": "Sitio personal para presentar mis proyectos, tecnologías y experiencia, con filtros y páginas de detalle.",
    "category": "personal",
    "featured": false,
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "image": "assets/projects/portafolio.svg",
    "imageAlt": "Ilustración del portafolio personal de José Rea",
    "imageCaption": "Ilustración de referencia del portafolio personal.",
    "github": "https://github.com/joserea-uees/portafolio",
    "demo": "index.html",
    "problem": "Necesitaba un espacio propio para presentar mis proyectos, explicar mi participación y facilitar el contacto profesional.",
    "solution": "Desarrollé un sitio con HTML, CSS y JavaScript, con proyectos organizados en un archivo de datos, filtros combinables y una página de detalle para cada trabajo.",
    "features": [
      "Filtros por categoría y tecnología.",
      "Páginas de detalle con funcionalidades y participación.",
      "Imágenes de referencia para cada proyecto.",
      "Diseño adaptable y navegación móvil.",
      "Secciones de tecnologías, formación y contacto."
    ],
    "role": "Proyecto personal: personalización de la interfaz, organización del contenido y desarrollo de filtros y vistas de detalle.",
    "learned": "Manipulación del DOM, estilos adaptables con CSS y organización de contenido reutilizable en JavaScript. También aprendí a comunicar mi trabajo técnico de forma clara."
  }
];/**
 * Catálogo de tecnologías conocidas, agrupadas por categoría.
 * Para agregar o quitar una tecnología, solo edita este objeto.
 * "icon" es un ícono de Lucide (https://lucide.dev/icons) por nombre.
 */
const TECHNOLOGIES = {
  Frontend: [
    {"name":"Angular","icon":"code-2"},
    {"name":"TypeScript","icon":"file-code-2"},
    {"name":"Tailwind CSS","icon":"palette"},
    {"name":"RxJS","icon":"workflow"},
    {"name":"Chart.js","icon":"chart-column"},
    {"name":"SheetJS","icon":"table"},
    {"name":"jsPDF","icon":"file-text"},
    { name: "HTML", icon: "file-code-2" },
    { name: "CSS", icon: "palette" },
    { name: "JavaScript", icon: "file-json-2" },
    { name: "React", icon: "atom" }
  ],
  Backend: [
    {"name":"NestJS","icon":"server"},
    {"name":"TypeORM","icon":"database"},
    {"name":"JWT","icon":"key-round"},
    { name: "PHP", icon: "server" },
    { name: "Laravel", icon: "flame" },
    { name: "Node.js", icon: "hexagon" },
    { name: "Python", icon: "terminal-square" }
  ],
  "Bases de datos": [
    { name: "MySQL", icon: "database" },
    { name: "PostgreSQL", icon: "database-zap" },
    { name: "SQL Server", icon: "server-cog" },
    { name: "MongoDB", icon: "leaf" }
  ],
  Herramientas: [
    { name: "Vite", icon: "zap" },
    { name: "Zod", icon: "list-checks" },
    { name: "Firebase Hosting", icon: "cloud" },
    { name: "Firebase Authentication", icon: "shield-check" },
    {"name":"Swagger","icon":"book-open"},
    {"name":"Vitest","icon":"check-check"},
    {"name":"Supertest","icon":"test-tubes"},
    {"name":"Bruno","icon":"send"},
    { name: "Git", icon: "git-branch" },
    { name: "GitHub", icon: "github" },
    { name: "Docker", icon: "container" },
    { name: "Linux", icon: "terminal" }
  ]
};

/**
 * Línea de tiempo de educación / experiencia.
 * Opcional y fácil de editar: agrega, quita o reordena entradas.
 * "type": "education" | "experience" | "certification"
 */
const TIMELINE = [
  {
    type: "education",
    title: "Ingeniería en Ciencias de la Computación",
    place: "Universidad de Especialidades Espíritu Santo (UEES)",
    period: "2023 — presente",
    description: "Formación en desarrollo de software, estructuras de datos y bases de datos."
  },
  {
    type: "certification",
    title: "AWS Academy Graduate — Cloud Developing",
    place: "AWS Academy",
    period: "Diciembre de 2026",
    description: "Formación completada en Cloud Developing, con una duración de 40 horas.",
    credential: "https://www.credly.com/go/HFJvTkzb"
  },
  {
    type: "certification",
    title: "AWS Academy Graduate — Cloud Web Application Builder",
    place: "AWS Academy",
    period: "Diciembre de 2026",
    description: "Formación completada en Cloud Web Application Builder, con una duración de 12 horas.",
    credential: "https://www.credly.com/go/q1jt7UnH"
  },
  {
    type: "experience",
    title: "Desarrollador web",
    place: "Cámara de Comercio de Samborondón — Pulsotek",
    period: "2026",
    description: "Desarrollo de aplicaciones web para apoyar los procesos de la organización, con trabajo en interfaces, lógica de negocio e integración de bases de datos."
  }
];

/** Información de contacto — reemplaza con tus datos reales. */
const CONTACT = {
  name: "José Miguel Rea",
  role: "Computer Science Engineering Student & Software Developer",
  email: "tu-correo@example.com",
  github: "https://github.com/joserea-uees",
  linkedin: "https://www.linkedin.com/in/jos%C3%A9-rea-620a66394/"
};
