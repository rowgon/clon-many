# FlowStack AI (`clon-many`) — Constructor Visual de Automatizaciones Omnicanal

**FlowStack AI** es un constructor visual de flujos conversacionales al estilo *ManyChat* combinado con un simulador de agendamiento y seguimiento comercial automatizado mediante **Google Gemini**, **Vertex AI** y **Voice AI**.

Permite diseñar arquitecturas de conversión multicanal (WhatsApp, Instagram, Facebook Messenger, Web y Voz) y simular el recorrido completo del prospecto desde el primer clic en el anuncio hasta la cita agendada en el CRM.

---

## ✨ Características Principales

- **Arquitectura Visual por Nodos:** Lienzo interactivo con `@xyflow/react` para construir embudos de captación, calificación y seguimiento de 35 días.
- **Integración con Google Gemini:** Respuestas dinámicas en tiempo real, análisis de intención del lead y calificación automática.
- **Automatización de Citas y Llamadas:** Flujos híbridos que combinan mensajes de texto con llamadas de confirmación por IA de voz.
- **Panel de Métricas y Simulación:** Visualización del estado de cada etapa del embudo y pruebas en vivo del asistente comercial.
- **Video Promo & Recursos Integrados:** Incluye composición audiovisual promocional (`promo-reel-a4r`) y manual operativo completo.

---

## 🛠️ Stack Tecnológico

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, `@xyflow/react`, Recharts, Lucide React.
- **Backend:** Express + TypeScript (`server.ts`), SQLite (`better-sqlite3`).
- **IA:** `@google/genai` (Google AI Studio / Gemini API).
- **Contenedores:** `Dockerfile` y `docker-compose.yml` incluidos.

---

## 🚀 Ejecución Rápida

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env

# 3. Levantar servidor de desarrollo
npm run dev
```

Para construir y ejecutar en producción:
```bash
npm run build:all
npm start
```

---

## 📚 Manual de Usuario

Revisa el archivo [`MANUAL_DEL_USUARIO_A4R.md`](./MANUAL_DEL_USUARIO_A4R.md) incluido en el repositorio para conocer cómo conectar canales (Meta, LinkedIn, Web) y estructurar secuencias comerciales.

---
**Desarrollado por [Román González (gonrow.com)](https://gonrow.com)**
