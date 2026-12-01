// ─────────────────────────────────────────────────────────────
//  TODO EL CONTENIDO DEL PORTAFOLIO VIVE AQUÍ.
//  Para cambiar un texto o un enlace, edita este archivo.
//  Las capturas no se escriben aquí: copia las imágenes a
//  public/proyectos/<id del proyecto>/ y aparecen solas.
// ─────────────────────────────────────────────────────────────

export const perfil = {
  nombre: "Isidro Moreno Díaz",
  rol: "Desarrollador Full-Stack Junior",
  stackPrincipal: ["TypeScript", "Next.js", "Python"],
  disponibilidad: "Disponible para residencia profesional, enero 2027",
  intro:
    "Estudiante de 9.º semestre de Ingeniería en TIC. Construyo sistemas web y móviles para problemas reales: " +
    "del registro en papel de un cuerpo de bomberos a una app que funciona sin internet en el campo.",
  ubicacion: "Puruándiro, Michoacán, México",
  correo: "isidromorenodiaz123@gmail.com",
  telefono: "438 107 2392",
  linkedin: "https://www.linkedin.com/in/isidro-moreno-diaz-9112a1453/",
  github: "https://github.com/junior-1030",
  cv: "/Isidro_Moreno_CV.pdf",
  // Vista previa del CV. Al cambiar el PDF, vuelve a ejecutar scripts/vista-cv.ps1.
  cvVista: "/cv-vista.png",
  // Para cambiar la foto, reemplaza public/foto.png (idealmente PNG con fondo transparente).
  foto: "/Retrato_profesional_con_traje_negro-removebg-preview (1).png",
};

// Tres datos verificables en lugar de contadores animados.
export const destacados = [
  { titulo: "Sistema para una institución real", texto: "Responsable del módulo financiero de SIGOF, el sistema del H. Cuerpo de Bomberos de Puruándiro." },
  { titulo: "App en uso diario", texto: "App Android sin conexión, con servidor propio, 47 pruebas automatizadas y compilación automática." },
  { titulo: "Software que toca el mundo físico", texto: "Integraciones con un lector biométrico, comandos de voz en español y visión por computadora." },
];

// Cámbialo a true cuando tus repositorios sean públicos en GitHub.
// Mientras sean privados, quien abra el enlace ve un error 404.
export const reposPublicos = false;

export type Proyecto = {
  id: string;
  nombre: string;
  subtitulo: string;
  contexto: string; // ej. "Proyecto integrador, equipo de 3"
  periodo: string;
  queEs: string;
  comoSeHizo: string[];
  stack: string[];
  repo: string;
  lugar: string; // el sitio real para el que se hizo
  color: string; // oscuro, para que el texto blanco se lea
  formato: "web" | "movil" | "video"; // cómo se presentan las capturas
  // Pie de foto por archivo. El orden de esta lista es el orden de la galería;
  // las imágenes que no estén aquí aparecen al final.
  capturas: Record<string, string>;
};

export const proyectos: Proyecto[] = [
  {
    id: "sigof",
    lugar: "Cuartel de bomberos",
    color: "#a8261d",
    nombre: "SIGOF-Bomberos",
    subtitulo: "Sistema de reportes operativos y financieros",
    contexto: "Proyecto integrador, equipo de 3, líder de proyecto",
    periodo: "09/2026 – 12/2026",
    queEs:
      "Un sistema web para el H. Cuerpo de Bomberos y Rescate de Puruándiro, que registraba sus emergencias y finanzas en papel. " +
      "Reúne reportes de servicio, corte de caja y estadísticas, con permisos según el rol de cada usuario.",
    comoSeHizo: [
      "Lo desarrollamos en equipo con Next.js y TypeScript, usando Prisma sobre MySQL (en Docker para desarrollo). Participé en las reuniones de requerimientos con el cuartel.",
      "Mi parte fue el módulo financiero: corte de caja mensual con saldo acumulado y foto del recibo, historial con filtros y exportación a PDF, y dashboard comparado con el año anterior.",
      "El dinero se calcula con decimal.js, y los movimientos no se borran: se anulan con un motivo y quedan en la auditoría.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "MySQL", "Prisma", "Zod", "decimal.js", "Vitest", "Docker"],
    repo: "https://github.com/junior-1030/SIGOF",
    formato: "web",
    capturas: {
      "sigoffinancierodashboard.png": "Dashboard financiero",
      "sigofcortedecaja.png": "Corte de caja mensual",
      "sigofhistorialfinanciero.png": "Historial financiero",
      "sigofemergenciasdashboard.png": "Dashboard de emergencias",
      "sigofhistorialemergencias.png": "Historial de emergencias",
      "sigofcapturadeguardia.png": "Captura de reporte de emergencia",
      "sigofauditoria.png": "Auditoría de cambios",
      "sigoflogin.png": "Inicio de sesión",
    },
  },
  {
    id: "stud-moreno",
    lugar: "Criadero",
    color: "#7a5410",
    nombre: "Stud Moreno",
    subtitulo: "App de gestión para criadero de aves",
    contexto: "Proyecto personal, en uso",
    periodo: "2026",
    queEs:
      "Una app Android para llevar el registro de un criadero: aves, genealogía, cruzas, incubación y salud. " +
      "Funciona sin internet, porque el registro se hace en el campo.",
    comoSeHizo: [
      "La interfaz está hecha con Next.js y TypeScript, y se empaqueta como app Android con Capacitor.",
      "Los datos viven en el teléfono (IndexedDB con Dexie) y se respaldan en la nube cuando hay señal, mediante un servidor en FastAPI con PostgreSQL (Supabase), desplegado en Render.",
      "El inicio de sesión funciona sin conexión. Tiene 47 pruebas automatizadas y el APK se compila con GitHub Actions.",
    ],
    stack: ["Next.js", "TypeScript", "Capacitor", "Dexie", "FastAPI", "PostgreSQL", "Vitest", "pytest", "GitHub Actions"],
    repo: "https://github.com/junior-1030/stud-moreno",
    formato: "movil",
    capturas: {
      "STUDMORENO_2.png": "Catálogo de ejemplares",
      "STUDMORENO.png": "Resumen del día",
      "STUDMORENO_6.png": "Respaldo y teléfonos autorizados",
      "STUDMORENO_4.png": "Lotes de incubación",
      "STUDMORENO_5.png": "Seguimiento de sanidad",
      "STUDMORENO_3.png": "Árbol genealógico y consanguinidad",
    },
  },
  {
    id: "erp-voz",
    lugar: "Refaccionaria",
    color: "#14508f",
    nombre: "ERP para refaccionarias",
    subtitulo: "Inventario multi-sucursal controlado por voz",
    contexto: "Proyecto escolar",
    periodo: "2026",
    queEs:
      "Un sistema para refaccionarias con punto de venta, inventario por sucursal, traspasos, reportes y auditoría. " +
      "El inventario se puede consultar y actualizar hablando en español.",
    comoSeHizo: [
      "La interfaz está hecha con React y Tailwind CSS, y la API con Node.js, Express y PostgreSQL, con acceso mediante JWT.",
      "Un servicio aparte en Python (Flask) interpreta los comandos de voz con spaCy y reconoce 9 intenciones, como “¿cuántos filtros hay?” o “llegaron 30 bujías”.",
      "RapidFuzz relaciona lo que dice la persona, como “filtro castrol”, con el nombre del producto en el catálogo.",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "JWT", "Python", "Flask", "spaCy", "RapidFuzz", "Web Speech API"],
    repo: "https://github.com/junior-1030/ERP-proyecto",
    formato: "web",
    capturas: {
      "erp-voz.png": "Comando de voz: productos por acabarse",
      "erp-voz-consulta.png": "Comando de voz: consulta de existencias",
      "erp-dashboard.png": "Dashboard de ventas",
      "erp-pos.png": "Punto de venta",
      "erp-inventario.png": "Inventario por sucursal",
      "erp-traspasos.png": "Traspasos entre sucursales",
      "erp-reportes.png": "Reporte de stock bajo",
      "erp-productos.png": "Catálogo de productos",
      "erp-login.png": "Inicio de sesión",
    },
  },
  {
    id: "gymflow",
    lugar: "Gimnasio",
    color: "#0b6660",
    nombre: "GymFlow Connect",
    subtitulo: "Control de acceso biométrico para gimnasio",
    contexto: "Desarrollo a medida, versión funcional",
    periodo: "2026",
    queEs:
      "Un sistema de gestión para gimnasio que controla el acceso de los socios con reconocimiento facial " +
      "y les avisa antes de que venza su membresía.",
    comoSeHizo: [
      "La interfaz está hecha con React y Tailwind CSS, y el servidor con Node.js, Express y PostgreSQL.",
      "El servidor se conecta por TCP con un lector facial ZKTeco, valida la membresía y abre el torniquete.",
      "Recepción ve cada acceso al instante con Socket.io, y una tarea programada envía los avisos por WhatsApp de lunes a sábado.",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Socket.io", "ZKTeco", "whatsapp-web.js"],
    repo: "https://github.com/junior-1030/GYMFLOW",
    formato: "web",
    capturas: {
      "gymflow-dashboard.png": "Control de acceso en tiempo real",
      "gymflow-socios.png": "Registro de socios",
      "gymflow-membresias.png": "Membresías y vencimientos",
      "gymflow-financiero.png": "Reporte financiero",
      "gymflow-notificaciones.png": "Avisos por WhatsApp",
    },
  },
];

export const experimentos: Proyecto[] = [
  {
    id: "vision-ia",
    lugar: "Cámara de seguridad",
    color: "#5b3590",
    nombre: "Detección de anomalías en video",
    subtitulo: "Visión por computadora con deep learning",
    contexto: "Proyecto escolar de IA",
    periodo: "2026",
    queEs: "Un modelo que detecta actividad sospechosa en video analizando secuencias completas, no imágenes sueltas.",
    comoSeHizo: [
      "ResNet50V2 extrae las características de cada fotograma y una red BiLSTM las analiza en ventanas de 50 fotogramas.",
      "Se entrenó con el dataset UCF-Crime y se probó en tiempo real con una cámara web.",
      "Llegó a cerca de 76% de precisión en validación. Usé EarlyStopping para conservar el mejor modelo y limitar el sobreajuste.",
    ],
    stack: ["Python", "TensorFlow", "Keras", "OpenCV", "NumPy"],
    repo: "https://github.com/junior-1030/seguridad-ia",
    formato: "video",
    capturas: {
      "vision-ia-normal.png": "Actividad normal",
      "vision-ia-sospechosa.png": "Actividad sospechosa",
      "vision-ia-alerta.png": "Alerta crítica",
      "01-historial-de-entrenamiento.png": "Historial de entrenamiento",
    },
  },
];

export const habilidades = [
  { grupo: "Lenguajes", items: ["TypeScript", "JavaScript", "Python", "SQL"] },
  { grupo: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS"] },
  { grupo: "Backend y móvil", items: ["Node.js", "Express", "FastAPI", "APIs REST", "Capacitor (Android)"] },
  { grupo: "Datos", items: ["PostgreSQL", "MySQL", "Prisma", "SQLAlchemy", "Supabase"] },
  { grupo: "Calidad y despliegue", items: ["Git", "GitHub Actions", "Vitest", "pytest", "Docker", "Vercel", "Render"] },
  { grupo: "IA aplicada", items: ["spaCy", "TensorFlow", "OpenCV"] },
  { grupo: "Redes", items: ["Fundamentos TCP/IP", "Cisco Packet Tracer"] },
];

export const sobreMi = [
  "Me gusta entender el problema antes de escribir código: sentarme con quien va a usar el sistema y ver cómo trabaja hoy.",
  "Uso asistentes de IA para programar más rápido, pero reviso lo que generan y lo valido con pruebas. Si no puedo explicar una línea, no la entrego.",
  "Hablo inglés a nivel B1, así que puedo leer documentación y trabajar con equipos o clientes en inglés.",
];

export const formacion =
  "Ingeniería en Tecnologías de la Información y Comunicaciones, Instituto Tecnológico Superior de Puruándiro (TecNM), desde 08/2022, 9.º semestre.";
