# Laws tutor Ai — Historia del Derecho

Interfaz web minimalista de asistente de estudio en **Historia del Derecho**, construida con Next.js App Router y datos simulados tipados (con soporte opcional para API compatible con OpenAI / NVIDIA NIM vía `.env`).

## Funcionalidades principales

- **Chat con Laws tutor Ai:** Interfaz limpia para iniciar nuevas sesiones de estudio o consultar conversaciones guardadas.
- **4 conversaciones precargadas (10 mensajes en total):** Historial simulado sobre Historia del Derecho (*Ley de las XII Tablas*, *Código de Hammurabi*, *Carta Magna de 1215* y *Código Napoleónico de 1804*).
- **Orientación diferenciada de mensajes:** Los mensajes de `Usuario` se alinean a la derecha y las respuestas de `Laws tutor Ai` a la izquierda.
- **Estado de carga en bucle / respuesta real:** Si no hay API key real configurada, cada mensaje muestra `"Cargando su respuesta..."`; con una API key válida en `.env`, responde desde el servidor.
- **Paleta 70 / 20 / 10:** Diseño en blanco (70%), azul marino/royal (20%) y dorado (10%).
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

## Despliegue en Render (`onrender.com`)

El repositorio incluye [render.yaml](render.yaml) para desplegar como Web Service en Node.js:

1. Conecta el repositorio en Render (New → Blueprint o Web Service).
2. Build Command: `npm install && npm run build`
3. Start Command: `npm start` (`next start -H 0.0.0.0`)
4. Configura las variables de entorno en Render (`OPENAI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`).
