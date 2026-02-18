# Angel Pérez — Sitio Web Profesional

Sitio web de portafolio y servicios para **Angel Jesús Pérez Velásquez**, Ingeniero en Sistemas y Consultor TI Senior.

## 🚀 Stack Tecnológico

- **Framework:** Next.js 16 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** CSS inline + globals.css (sin Tailwind)
- **Animaciones:** Framer Motion
- **Iconos:** Lucide React
- **Fuente:** Montserrat (Google Fonts via next/font)
- **Deploy:** Vercel

## 📦 Instalación local

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

## 🏗️ Build de producción

```bash
npm run build
npm run start
```

## 📁 Estructura del proyecto

```
src/
├── app/
│   ├── globals.css       # Sistema de diseño CSS
│   ├── layout.tsx        # Layout raíz con fuente Montserrat
│   └── page.tsx          # Página principal
├── components/
│   ├── Navbar.tsx        # Navegación fija con scroll suave
│   ├── Hero.tsx          # Sección hero con CTA a WhatsApp
│   ├── Services.tsx      # Catálogo de servicios con carrito
│   ├── About.tsx         # Perfil ejecutivo con foto
│   ├── TechStack.tsx     # Stack tecnológico
│   ├── Experience.tsx    # Timeline de experiencia
│   ├── Contact.tsx       # Formulario de contacto
│   ├── Footer.tsx        # Pie de página
│   └── Cart.tsx          # Carrito de servicios
└── lib/
    └── context/
        └── CartContext.tsx  # Estado global del carrito
```

## 🌐 Deploy en Vercel

El proyecto está configurado para deploy automático en Vercel.
Conecta el repositorio GitHub a Vercel y el deploy se realiza automáticamente en cada push a `master`.
