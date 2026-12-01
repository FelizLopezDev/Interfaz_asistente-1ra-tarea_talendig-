# Tutor Ai — Historia del Derecho

Interfaz web minimalista de asistente de estudio en **Historia del Derecho**, construida con Next.js App Router y datos simulados tipados (sin conexión a un modelo de IA externo).

## Funcionalidades principales

- **Chat con Tutor Ai:** Interfaz limpia para iniciar nuevas sesiones de estudio o consultar conversaciones guardadas.
- **4 conversaciones precargadas (10 mensajes en total):** Historial simulado sobre Historia del Derecho (*Ley de las XII Tablas*, *Código de Hammurabi*, *Carta Magna de 1215* y *Código Napoleónico de 1804*).
- **Orientación diferenciada de mensajes:** Los mensajes de `Usuario` se alinean a la derecha y las respuestas de `Tutor Ai` a la izquierda.
- **Estado de carga en bucle:** Cada mensaje válido enviado muestra la respuesta de `Tutor Ai` con el indicador animado `"Cargando su respuesta..."`.
- **Paleta simple 70 / 20 / 10:** Diseño monocromático en negro, gris y blanco.
- **Diseño adaptable y accesible:** Barra lateral fija en escritorio, menú `Sheet` en dispositivos móviles, navegación por teclado (`Tab`, `Enter` para enviar y `Shift+Enter` para salto de línea) y validación de entrada (no vacío y máximo 1000 caracteres).

## Lenguajes y tecnologías

- **TypeScript** — Tipado estático estricto en componentes, datos y Server Actions.
- **Next.js 15 (App Router)** — Server Components (`app/layout.tsx`, `app/page.tsx`) y Server Actions (`actions/chat.ts`).
- **React 19** — Hooks de estado y formulario (`useActionState`).
- **Tailwind CSS v4** — Estilizado utilitario.
- **Radix UI (`@radix-ui/react-dialog`)** — Base accesible para el componente `Sheet` móvil.
- **Lucide React** — Iconografía.
- **Vitest + Testing Library** — Pruebas unitarias y de componentes.

## Estructura del proyecto

```text
├── actions/
│   ├── __tests__/
│   │   └── chat.test.ts
│   └── chat.ts
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── chat/
│   │   ├── __tests__/
│   │   │   └── MessageBubble.test.tsx
│   │   ├── ChatShell.tsx
│   │   ├── MessageBubble.tsx
│   │   └── SidebarItem.tsx
│   └── ui/
│       └── sheet.tsx
├── data/
│   └── mock-chats.ts
├── lib/
│   └── utils.ts
├── types/
│   └── chat.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
├── vitest.config.ts
└── vitest.setup.ts
```

## Cómo instalar y ejecutar

### Requisitos previos

- **Node.js** `18.18` o superior
- **npm**

### Instalación

1. Entra al directorio del proyecto e instala las dependencias:

   ```bash
   npm install
   ```

### Comandos disponibles

- **Modo desarrollo** (limpia `.next` automáticamente antes de iniciar):

  ```bash
  npm run dev
  ```

  Luego abre `http://localhost:3000` en tu navegador.

- **Pruebas unitarias:**

  ```bash
  npm test
  ```

- **Compilación para producción:**

  ```bash
  npm run build
  ```

- **Servidor de producción:**

  ```bash
  npm run start
  ```
