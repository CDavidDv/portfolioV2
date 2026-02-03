// ===== PERFIL PRINCIPAL =====
export const profile = {
  name: "Carlos David",
  role: "Desarrollador de software fullstack",
  tagline: "Transformo ideas en soluciones digitales",
  bio: "Licenciado en Ciencias Computacionales con experiencia en desarrollo web, fullstack y móvil. Apasionado por crear soluciones robustas y escalables.",
  email: "tu.email@dominio.com",
  links: [
    { label: "GitHub", href: "https://github.com/CDavidDv", icon: "github" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/carlos-david-bt/", icon: "linkedin" },
    { label: "Email", href: "mailto:carlos.david1806@gmail.com", icon: "email" },
  ],
};

// ===== PROYECTOS CON TIMELINE =====
export type ProjectCategory = "web" | "fullstack" | "mobile" | "desktop";

export interface TimelineProject {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  year: number;
  month: number;
  description: string;
  longDescription?: string;
  technologies: string[];
  images: string[];
  category: ProjectCategory;
  client?: string;
  challenge?: string;
  solution?: string;
  urlweb?: string;
  url?: string;
}

export const projects: TimelineProject[] = [
  {
    id: "1",
    title: "Figra-gas",
    date: "2022-06-01",
    year: 2022,
    month: 6,
    description: "Sitio web corporativo con catálogo de productos",
    longDescription: "Página web para empresa de distribución de gas con HTML, CSS, Bootstrap y JavaScript vanilla. Diseño simple y responsivo mostrando productos y servicios.",
    technologies: ["javascript", "html", "css", "bootstrap", "php", "mysql"],
    images: ["/images/projects/figragas.webp"],
    category: "web",
    client: "Figra-gas",
    challenge: "Crear una presencia web simple pero profesional",
    solution: "Sitio estático con formulario de contacto",
    url: "https://github.com/CDavidDv/Figra-Gas",
  },
  {
    id: "2",
    title: "Laboratorios Tlatlauquitepec",
    date: "2023-03-01",
    year: 2023,
    month: 3,
    description: "Sitio corporativo con Astro y Tailwind",
    longDescription: "Página web profesional para laboratorio clínico. Diseño empresarial con colores institucionales utilizando Astro como SSG y Tailwind CSS.",
    technologies: ["javascript", "html", "css", "tailwind", "astro"],
    images: ["/images/projects/labtlatlauquitepec.webp"],
    category: "web",
    client: "Laboratorios Tlatlauquitepec",
    urlweb: "https://www.labtlatlauquitepec.com/",
    url: "https://github.com/CDavidDv/labortorio-page",
  },
  {
    id: "3",
    title: "MACE Technology",
    date: "2023-05-01",
    year: 2023,
    month: 5,
    description: "Sitio de emprendimiento de desarrollo web",
    longDescription: "Página web para emprendimiento enfocado en desarrollo de soluciones digitales. Construida con Astro para excelente rendimiento.",
    technologies: ["javascript", "html", "css", "tailwind", "astro"],
    images: ["/images/projects/mace.webp"],
    category: "web",
    client: "Emprendimiento propio",
    urlweb: "https://www.mace-technology.com/",
    url: "https://github.com/CDavidDv/mace-technology",
  },
  {
    id: "4",
    title: "Sistema Laboratorios (Desktop)",
    date: "2023-04-01",
    year: 2023,
    month: 4,
    description: "Aplicación de escritorio con Java y SQLite",
    longDescription: "Programa de escritorio para gestión de laboratorio. Desarrollado en Java con NetBeans e interfaz amigable para manejo de datos en SQLite.",
    technologies: ["java", "sqlite", "netbeans"],
    images: ["/images/projects/laboratorios.webp"],
    category: "desktop",
    client: "Laboratorios Tlatlauquitepec",
  },
  {
    id: "5",
    title: "Connect 4",
    date: "2023-07-01",
    year: 2023,
    month: 7,
    description: "Juego interactivo con React",
    longDescription: "Juego de Connect 4 implementado con React y hooks para aprender manejo de estado. Desplegado en Netlify.",
    technologies: ["javascript", "html", "css", "tailwind", "react"],
    images: ["/images/projects/connect4.webp"],
    category: "web",
    urlweb: "https://wonderful-lolly-448912.netlify.app/",
    url: "https://github.com/CDavidDv/react-practice",
  },
  {
    id: "6",
    title: "Portfolio Anterior",
    date: "2023-08-01",
    year: 2023,
    month: 8,
    description: "Portfolio personal v1 con grid Bento",
    longDescription: "Primer versión del portfolio personal con diseño innovador basado en grid Bento. Demostración de habilidades en frontend.",
    technologies: ["javascript", "html", "css", "tailwind", "astro"],
    images: ["/images/projects/portfolio.webp"],
    category: "web",
    urlweb: "https://portfoliocdavidv.netlify.app/",
    url: "https://github.com/CDavidDv/portfolio",
  },
  {
    id: "7",
    title: "CV Online",
    date: "2023-09-01",
    year: 2023,
    month: 9,
    description: "CV imprimible y online con Astro",
    longDescription: "Currículum vitae en formato web imprimible. Construido con Astro permitiendo versión digital y PDF.",
    technologies: ["javascript", "html", "css", "astro"],
    images: ["/images/projects/cv.webp"],
    category: "web",
    urlweb: "https://cv-carlos-david-bt.netlify.app",
    url: "https://github.com/CDavidDv/cv",
  },
  {
    id: "8",
    title: "Marquesitas POS",
    date: "2024-01-01",
    year: 2024,
    month: 1,
    description: "Sistema POS fullstack con Laravel y Vue 3",
    longDescription: "Aplicación fullstack para negocio de postres. Gestión de ventas, inventario y múltiples sucursales con Laravel backend y Vue 3 frontend.",
    technologies: ["javascript", "html", "css", "tailwind", "vue", "php", "laravel", "mysql"],
    images: ["/images/projects/marquesitas.webp"],
    category: "fullstack",
    client: "Marquesitas",
    challenge: "Crear sistema POS que funcione en múltiples sucursales",
    solution: "Aplicación web fullstack con gestión centralizada",
    url: "https://github.com/CDavidDv/marquesitas4",
  },
  {
    id: "9",
    title: "Real de Plateros POS",
    date: "2024-03-01",
    year: 2024,
    month: 3,
    description: "Sistema POS avanzado con servidor local",
    longDescription: "Sistema completo de punto de venta para empresa productora de pastes. Funciona en servidor local permitiendo comunicación directa con impresoras sin depender de internet.",
    technologies: ["javascript", "html", "css", "tailwind", "vue", "php", "laravel", "mysql"],
    images: ["/images/projects/realplateros.webp"],
    category: "fullstack",
    client: "Real de Plateros",
    challenge: "Sistema POS offline con impresoras locales",
    solution: "Servidor local con API para gestión completa",
  },
  {
    id: "10",
    title: "MONKITS",
    date: "2024-03-04",
    year: 2025,
    month: 12,
    description: "Trabaje dentro de monkits en el mantenimiento, desarrollo e innovación de nuevas funcionalidades sus sistemas y aplicaciones.",
    longDescription: "Desarrollo de funcionalidades nuevas y mantenimiento de sistemas y aplicaciones existentes dentro de la empresa MONKITS.",
    technologies: ["javascript", "html", "css", "tailwind", "android", "php", "laravel", "mysql", "pic18f", "electronica"],
    images: ["/images/projects/monkits.webp"],
    category: "fullstack",
    client: "MONKITS",
    challenge: "Desarrollo de nuevas funcionalidades y mantenimiento de sistemas y aplicaciones existentes",
    solution: "Implementación de mejoras continuas y nuevas características",
  },
];

// ===== HABILIDADES =====
export interface SkillGroup {
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["JavaScript", "HTML", "CSS", "Tailwind CSS", "Astro", "Vue 3", "React"],
  },
  {
    title: "Backend",
    items: ["PHP", "Laravel", "Node.js", "REST APIs", "Autenticación"],
  },
  {
    title: "Mobile",
    items: ["Flutter", "Dart", "Android Studio"],
  },
  {
    title: "Base de Datos",
    items: ["MySQL", "SQLite", "SQL"],
  },
  {
    title: "DevOps & Deploy",
    items: ["Netlify", "Hostinger", "SSH", "CI/CD básico"],
  },
  {
    title: "Otros",
    items: ["Git", "GitHub", "Agile", "Problem Solving"],
  },
];

// ===== EXPERIENCIA =====
export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export const experience: Experience[] = [
  {
    company: "Monkits",
    role: "Desarrollador Fullstack",
    period: "2024 - Actualidad",
    description: [
      "Desarrollo de plataformas web con Vue 3, Astro y Tailwind CSS",
      "APIs y backends con Laravel/PHP; despliegues en Netlify y Hostinger",
      "Integración de tiempo real con Pusher para experiencias interactivas",
      "Mantenimiento de apps móviles (Flutter) y publicación en Play Store",
    ],
  },
];

// ===== EDUCACIÓN =====
export interface Education {
  degree: string;
  school: string;
  year: string;
}

export const education: Education[] = [
  {
    degree: "Licenciado en Ciencias Computacionales",
    school: "Tu Universidad",
    year: "2023",
  },
];

// ===== MENÚ DE NAVEGACIÓN =====
export const navItems = [
  { label: "Inicio", href: "#inicio", icon: "home" },
  { label: "Sobre mí", href: "#about", icon: "user" },
  { label: "Habilidades", href: "#skills", icon: "code" },
  { label: "Timeline", href: "#timeline", icon: "briefcase" },
  { label: "Contacto", href: "#contact", icon: "mail" },
];
