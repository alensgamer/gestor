# Gestor

Sistema de gestión web modular desarrollado con **Angular** y **TypeScript**, diseñado con un sistema de estilos visual limpio y moderno basado en Vanilla CSS.

## 🎯 Objetivo del Proyecto

Este proyecto nace con un propósito formativo y de desarrollo personal:
- **Practicar y retomar la programación** tras un periodo de inactividad o para afianzar fundamentos sólidos.
- **Construir una aplicación completa desde cero**, abarcando tanto la interfaz de usuario como la lógica de negocio y la integración con el backend.
- Experimentar con arquitecturas modulares, buenas prácticas de desarrollo web moderno y diseño de interfaces intuitivas.

---

## 🛠️ Tecnologías Utilizadas

- **Frontend:** Angular (Signals, Standalone Components, Reactive Forms / Template Forms).
- **Estilos:** Sistema de diseño modular basado en **Vanilla CSS** con variables personalizadas (`CSS Custom Properties`).
- **Backend / SSR:** Node.js, Express, Angular SSR.
- **Herramientas:** TypeScript, Vite / Vitest, Prettier.

---

## 🚀 Guía de Inicio Rápido

Sigue estos pasos para poner en marcha el proyecto en tu entorno local:

1. **Clonar el repositorio:**
   ```bash
   git clone <url-del-repositorio>
   cd Gestor
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo:**
   ```bash
   npm start
   ```
   La aplicación estará disponible en `http://localhost:4200/`.

4. **Compilar para producción:**
   ```bash
   npm run build
   ```

---

## 📁 Estructura del Proyecto

```text
src/
├── app/
│   ├── components/     # Componentes modulares (Login, Crear Cuenta, Home, Inventario)
│   ├── guard/          # Guardias de rutas y seguridad
│   ├── models/         # Modelos e interfaces de datos (Usuario, Producto)
│   └── services/       # Servicios de autenticación e inventario
├── styles.css          # Sistema de diseño global y variables CSS
└── index.html          # Punto de entrada HTML principal
```

---

## 📄 Licencia

Proyecto de uso personal y educativo.
