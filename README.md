# A4R ARM — Constructor Visual de Automatizaciones Omnicanal

**A4R ARM** es tu asistente comercial con inteligencia artificial. Recibe a los clientes que te escriben por WhatsApp, web o redes sociales, les responde en segundos, los califica y agenda citas en tu calendario — todo automáticamente, las 24 horas del día.

Ideal para equipos de ventas, agencias y negocios que quieren captar más clientes sin contratar más personal.

---

## ¿Qué hace por ti?

| Función | ¿En qué te ayuda? |
|---------|-------------------|
| **Bandeja en Vivo** | Ve todos los chats de WhatsApp y web en un solo lugar. |
| **IA conversacional** | Responde a los clientes en menos de 4 segundos, como si fuera una persona de tu equipo. |
| **Cualificación automática** | La IA pregunta presupuesto, ciudad y necesidad antes de ofrecer una cita. |
| **Agendamiento** | Reserva citas en tu calendario y las guarda en la ficha del cliente. |
| **Tareas IA Plus** | La IA crea recordatorios automáticos (llamar a un cliente, enviar cotización, etc.). |
| **Vista Gerencial** | Ve cuántos clientes tiene cada asesor, cuántas citas cerró y cuánto vendió. |
| **Conexiones** | Conecta WhatsApp, chat de web, Instagram, Facebook y anuncios de Meta/Google. |

---

## 🚀 Empezar en 3 pasos

### 1. Instalar
```bash
npm install
```

### 2. Configurar
```bash
cp .env.example .env
```
Abre `.env` y rellena al menos `GEMINI_API_KEY` (para que el asistente IA funcione) y `APP_URL` (la dirección de tu plataforma).

### 3. Levantar
```bash
npm run dev
```
Tu plataforma estará lista en `http://localhost:3000`.

---

## 📊 Datos de demostración incluidos

La plataforma trae un archivo de demostración con **8 clientes de ejemplo, 6 tareas y 5 reglas de automatización**. Cuando levantes el servidor por primera vez, se cargarán automáticamente para que puedas probar todo sin tener que escribir nada.

Si quieres forzar la carga desde el navegador o terminal, usa:
```bash
curl -X POST http://localhost:3000/api/demo/seed \
  -H 'Content-Type: application/json' \
  -H 'x-tenant-id: default' \
  -d '{"force": true}'
```

---

## 📖 Manual de usuario

¿Necesitas ayuda paso a paso? Lee el [`MANUAL_DEL_USUARIO_A4R.md`](./MANUAL_DEL_USUARIO_A4R.md). Está escrito en lenguaje sencillo y te guía desde el primer login hasta conectar WhatsApp y asignar clientes a tu equipo.

---

## 🛠️ Tecnología

- **Frontend:** React 19, TypeScript, Vite, Tailwind CSS
- **Backend:** Express + TypeScript (`server.ts`)
- **IA:** Google Gemini (`@google/genai`)
- **Pruebas:** 16 tests automatizados que verifican tareas, leads, asignaciones y autenticación

---

## 📦 Despliegue rápido

### Desarrollo
```bash
npm run dev
```

### Producción
```bash
npm run build:all
npm start
```

---

## ¿Necesitas ayuda?

Revisa el manual de usuario, o escríbenos a soporte con una captura de pantalla si algo no funciona.

---

Desarrollado por [Román González (gonrow.com)](https://gonrow.com)
