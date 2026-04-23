# Finals Assignment - Personal Website

This project implements the three modular assignments (Finals_A1, Finals_A2, Finals_A3) from the ReactJS CRUD Operations learning module.

## Project Overview

A personal portfolio website built with React, TypeScript, and Vite, featuring:
- Modular component architecture
- Client-side routing with React Router
- Dynamic multi-theme system using Context API
- Form handling with React Hook Form
- Responsive design

## Features Implemented

### Finals_A1 - Personal Website Infrastructure
- ✅ Three primary pages: Home, About Me, Contact Me
- ✅ Component Assembly: Header, Footer, Navbar, BioContent, ContactForm
- ✅ Persistent Navbar with NavLink for active styling
- ✅ 404 Error handling page
- ✅ Modular component architecture

### Finals_A2 - Dynamic Multi-Theme Context
- ✅ Theme switching system (Light, Dark, Ocean, Forest)
- ✅ ThemeContext implementation using Context API
- ✅ Global state management for theme
- ✅ Visual theme changes across all components
- ✅ Theme toggle button in Navbar

### Finals_A3 - Advanced Form Orchestration
- ✅ Contact form with Sender Name and Message fields
- ✅ Form validation using react-hook-form
- ✅ Modal-style success message display
- ✅ Theme compliance across form inputs
- ✅ Decorated/styled submission feedback

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **React Hook Form** - Form management
- **Context API** - State management

## Setup and Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Navbar.tsx
│   ├── BioContent.tsx
│   └── ContactForm.tsx
├── pages/
│   ├── Home.tsx
│   ├── AboutMe.tsx
│   ├── ContactMe.tsx
│   └── NotFound.tsx
├── context/
│   └── ThemeContext.tsx
├── App.tsx
├── main.tsx
├── App.css
└── index.css
```

## Architectural Patterns

### Component Hierarchy
```
App (Router & Global Providers)
├── Header
├── Navbar (uses ThemeContext)
├── Main Content (Routes)
│   ├── Home + BioContent
│   ├── AboutMe
│   ├── ContactMe + ContactForm
│   └── NotFound
└── Footer
```

### Theme Context Flow
```
ThemeProvider (Global Atmosphere)
├── Navbar (Consumer - Theme Toggle)
├── All Components (Consume via CSS variables)
└── Dynamic className application
```

## Key Implementation Details

1. **Routing**: Implemented using React Router DOM with proper route definitions
2. **State Management**: Context API for global theme state
3. **Form Handling**: Uncontrolled components via react-hook-form for performance
4. **Styling**: CSS custom properties (variables) for dynamic theming
5. **Type Safety**: Full TypeScript implementation with proper typing

## Development Notes

- All components are functional components using React Hooks
- Theme changes are instant with CSS transitions
- Form validation provides immediate feedback
- Responsive design works on mobile and desktop
- No external UI libraries - custom CSS implementation

## Author

Created as part of the Structured Learning Module: ReactJS CRUD Operations

## License

Educational project - MIT License
