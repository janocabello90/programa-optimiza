# OPTIMIZA - Landing Page

Landing page para el programa OPTIMIZA, construida con Next.js, TypeScript y Tailwind CSS.

## 🚀 Inicio Rápido

### Instalación

Primero, instala las dependencias:

```bash
npm install
```

### Desarrollo

Ejecuta el servidor de desarrollo:

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver el resultado.

### Construcción

Para crear una versión de producción:

```bash
npm run build
npm start
```

## 🛠️ Tecnologías

- **Next.js 14** - Framework de React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS utility-first
- **React 18** - Biblioteca de UI

## 🎨 Identidad Visual

- **Azul marino** (#001f3f) - Color principal
- **Dorado** (#D4AF37) - Color de acento
- **Blanco** - Fondo y texto

## 📁 Estructura del Proyecto

```
programa-optimiza/
├── app/
│   ├── layout.tsx      # Layout principal con metadata
│   ├── page.tsx        # Landing page completa (11 bloques)
│   └── globals.css     # Estilos globales
├── components/
│   └── CalendlyEmbed.tsx  # Componente para embed de Calendly
├── package.json
├── tsconfig.json
└── tailwind.config.ts
```

## 📝 Configuración de Calendly

Para integrar tu Calendly:

1. Edita `components/CalendlyEmbed.tsx`
2. Reemplaza `https://calendly.com/tu-usuario/optimiza` con tu URL de Calendly

## ✨ Características

- ✅ 11 bloques de contenido según especificación
- ✅ Diseño responsive y moderno
- ✅ Identidad visual consistente
- ✅ Sin distracciones, enfoque en conversión
- ✅ Integración lista para Calendly
- ✅ SEO optimizado

## 🎯 Estructura de Contenido

1. **Hero** - Titular principal y CTA
2. **Identificación/Empatía** - Conexión emocional
3. **Reencuadre del Problema** - Autoridad
4. **Qué es OPTIMIZA** - Diferenciación
5. **Resultados** - Beneficios finales
6. **Qué incluye** - Valor del programa
7. **Para quién NO es** - Filtrado
8. **Garantía** - Eliminación de riesgo
9. **Precio** - Justificación del valor
10. **Acceso/Calendly** - Llamada cualificada
11. **CTA Final** - Último empujón
