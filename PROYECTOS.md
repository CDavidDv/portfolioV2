# Guía para Agregar Proyectos

## Cómo agregar un nuevo proyecto

Para agregar un nuevo proyecto a tu portafolio, sigue estos pasos:

### 1. Agregar las imágenes

1. Coloca las imágenes del proyecto en la carpeta `public/images/projects/`
2. Usa formatos optimizados como `.webp` para mejor rendimiento
3. Recomendación: usa nombres descriptivos como `nombre-proyecto.webp`

### 2. Editar el archivo de datos

Abre `src/data/profile.ts` y agrega tu proyecto al array `projects`:

```typescript
{
  id: "10", // ID único incrementable
  title: "Nombre del Proyecto",
  description: "Descripción detallada del proyecto, qué problema resuelve, tecnologías usadas, etc.",
  technologies: ["javascript", "react", "nodejs"], // Array de tecnologías
  images: ["/images/projects/mi-proyecto.webp"], // Array de rutas de imágenes
  urlweb: "https://mi-proyecto.com", // URL del sitio (opcional)
  url: "https://github.com/usuario/repo", // URL del repositorio (opcional)
  featured: true // true para proyectos destacados, false para otros
}
```

### 3. Estructura del objeto Project

- **id**: String único para identificar el proyecto
- **title**: Nombre del proyecto
- **description**: Descripción detallada
- **technologies**: Array de strings con las tecnologías usadas
- **images**: Array de rutas a las imágenes (mínimo 1)
- **urlweb**: URL del sitio web desplegado (opcional)
- **url**: URL del repositorio de código (opcional)
- **featured**: Boolean para marcar como proyecto destacado

### 4. Tecnologías soportadas con colores

Las siguientes tecnologías tienen colores predefinidos:
- javascript, html, css, tailwind, vue, react
- laravel, php, mysql, astro, java, sqlite
- netbeans, bootstrap

Si usas una tecnología nueva, se mostrará con color gris por defecto.

### 5. Proyectos destacados vs otros

- **Proyectos destacados** (`featured: true`): Se muestran en una sección especial con diseño más grande
- **Otros proyectos** (`featured: false`): Se muestran en una grilla más compacta

### 6. Múltiples imágenes

Aunque la estructura soporta múltiples imágenes por proyecto, actualmente se muestra solo la primera imagen. Para agregar más imágenes:

```typescript
images: [
  "/images/projects/proyecto-screenshot-1.webp",
  "/images/projects/proyecto-screenshot-2.webp",
  "/images/projects/proyecto-screenshot-3.webp"
]
```

### Ejemplo completo

```typescript
{
  id: "10",
  title: "E-commerce con Vue",
  description: "Plataforma de comercio electrónico desarrollada con Vue 3, Laravel y MySQL. Incluye carrito de compras, sistema de pagos y panel administrativo.",
  technologies: ["vue", "javascript", "laravel", "php", "mysql", "tailwind"],
  images: ["/images/projects/ecommerce-vue.webp"],
  urlweb: "https://mi-ecommerce.com",
  url: "https://github.com/usuario/ecommerce-vue",
  featured: true
}
```