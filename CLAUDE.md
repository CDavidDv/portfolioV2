# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server at localhost:4321 |
| `npm run build` | Build production site to ./dist/ |
| `npm run preview` | Preview built site locally |

## Project Architecture

This is an Astro-based portfolio website with Tailwind CSS v4. The architecture follows a component-based pattern:

### Core Structure
- **Layout**: `src/layouts/Layout.astro` - Main layout with Navbar/Footer, dark mode support, Spanish language
- **Pages**: `src/pages/index.astro` - Single-page portfolio importing all sections
- **Data**: `src/data/profile.ts` - Centralized data source for all portfolio content
- **Styles**: `src/styles/global.css` - Global styles, Tailwind CSS configuration

### Component Organization
Portfolio sections are modular components in `src/components/`:
- `Section.astro` - Reusable section wrapper with id, title, and optional subtitle
- `Hero.astro` - Landing section with name, role, summary
- `About.astro`, `Skills.astro`, `Experience.astro`, `Projects.astro`, `Education.astro`, `Contact.astro` - Individual portfolio sections
- `Navbar.astro`, `Footer.astro` - Navigation and footer components

### Data Flow
- All content data is centralized in `src/data/profile.ts`
- Components receive props from the main page which imports from the data file
- This pattern enables easy content updates without touching component files

### Styling
- Tailwind CSS v4 with Vite plugin integration
- Dark mode support with 'class' strategy
- Theme persistence via localStorage with system preference fallback
- Spanish content and semantic HTML structure