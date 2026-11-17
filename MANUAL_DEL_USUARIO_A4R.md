# Manual del Usuario: Sistema Comercial IA (A4R · Agency for Real Estate)

> **"Muchos canales. Una sola operación."**
> Este manual explica paso a paso cómo funciona tu asistente comercial omnicanal, cómo conectar **Meta (Facebook, Instagram y WhatsApp)**, **LinkedIn**, **Página Web (Sitio + SEO/AEO y Portales)**, **Meta Ads y Google Ads**, y cómo **crear o modificar flujos y automatizaciones** para distintos escenarios comerciales sin programar.

---

## 1. ¿Cómo funciona el Sistema Comercial IA?

La plataforma unifica la captación omnicanal inmobiliaria, el contacto en menos de 4 segundos, la cualificación natural de compradores e inversionistas, el agendamiento en calendario, la colaboración comercial entre brokers y la reactivación automática de prospectos inactivos en un **Ciclo de Vida Comercial Inmobiliario Autónomo de 6 Fases**:

### 1.1. Las 6 Fases del Ciclo de Vida Inmobiliario Autónomo

1. **Fase 01: Ingesta Omnicanal Inmobiliaria & Códigos QR**
   - Captura prospectos en tiempo real desde **WhatsApp Business Cloud API**, **Instagram Direct**, **Facebook Messenger & Lead Ads**, **LinkedIn Lead Gen Forms**, **Página Web Inmobiliaria (Sitio + SEO/AEO)**, **Portales (Inmuebles24, Lamudi, Propiedades.com)** y **Campañas (Meta Ads & Google Ads)**, además de **Códigos QR Inteligentes** colocados en vallas de desarrollos, stands, showrooms o folletos impresos.
   - Atribución total: conserva desarrollo consultado, `utm_source`, `utm_campaign`, `ad_id`, `gclid` y el mensaje de intención inicial prellenado.

2. **Fase 02: Respuesta Ultrarrápida (< 4 seg) con Gemini 2.5 Flash**
   - Apenas entra el comprador por cualquier canal, el Agente IA saluda y atiende 24/7 sin demora, brindando fichas técnicas, rango de precios, amenidades y ubicación con el tono profesional de A4R.
   - En canales con voz automatizada (Synthflow), ejecuta una llamada telefónica IA en menos de 60 segundos para validar interés de compra o inversión.

3. **Fase 03: Cualificación Inmobiliaria Natural**
   - La IA califica de manera humana y conversacional el presupuesto ($MXN / $USD), tipo de inmueble (departamento, lote, preventa, penthouse), forma de pago (crédito hipotecario, contado) y horizonte temporal de compra.
   - Clasifica al prospecto en el Pipeline Kanban con etiquetas dinámicas (`#VIP`, `#Inversionista`, `#Credito-Aprobado`).

4. **Fase 04: Agendamiento Autónomo de Visitas y Citas (Google Calendar)**
   - Cuando el comprador desea conocer el desarrollo o tener una llamada técnica, la IA consulta la disponibilidad de los asesores en **Google Calendar**, formaliza la cita (presencial en showroom o videollamada por Google Meet) y envía confirmación con ubicación y recordatorios.
   - Mueve al contacto a **Cita Agendada** en el Pipeline Kanban.

5. **Fase 05: Asesor Humano, Live Inbox & Negociación**
   - Los asesores pueden tomar el control de la conversación con **Pausa de IA en 1 clic**.
   - Cuentan con **Notas Internas Privadas** (con candado dorado para registrar historial de ofertas, estatus de crédito o comentarios reservados de equipo nunca visibles para el comprador), **Respuestas Rápidas con Atajos (`/`)** con variables dinámicas (`{nombre}`, `{empresa}`, `{asesor}`) y **Filtros por Etiquetas** en el Kanban.

6. **Fase 06: Reactivación Automática de Leads Fríos (`Follow-up Drip`)**
   - Si el comprador no vuelve a responder tras recibir el brochure o la lista de precios, el motor Drip envía secuencias escalonadas de valor (ej. a las 2h, 24h y 48h).
   - **Guardrail de seguridad**: Se cancela de manera automática e inmediata en el segundo en que el comprador escribe cualquier mensaje, y excluye a quienes ya agendaron visita presencial o cerraron contrato.

---

### 1.2. Mapa de Ruta Visual del Prospecto: De la Captación a la Venta

```
┌─────────────────────────┐
│ 1. ENTRADA OMNICANAL    │  Portales, Ads, Webchat, Formulario o QR en Showroom / Valla
└────────────┬────────────┘
             │ < 4 seg
┌────────────▼────────────┐
│ 2. CONVERSACIÓN IA      │  Gemini 2.5 Flash saluda, entrega brochure y califica presupuesto
└────────────┬────────────┘
             │
             ├──────────────────────────────────────────┐
             │ ¿Interés confirmado?                     │ ¿Prospecto inactivo / sin respuesta?
┌────────────▼────────────┐                ┌────────────▼────────────┐
│ 3. VISITA / GOOGLE MEET │                │ 4. MOTOR DRIP DE GOTEO  │
│    Google Calendar      │                │    Toques 2h, 24h, 48h  │
└────────────┬────────────┘                └────────────┬────────────┘
             │                                          │ Al responder:
             ├──────────────────────────────────────────┘ ¡Cancela Drip!
┌────────────▼────────────┐
│ 5. CIERRE & CRM         │  Live Inbox, Notas Internas, Atajos '/', Tags y Webhook Saliente a CRM
└─────────────────────────┘
```

---

## 2. Cómo Configurar y Conectar Cada Canal Paso a Paso

Para conectar tus canales, entra en el menú izquierdo a **1. Conectar Canales** (`Paso 1: Conectar Canales`).

---

### 2.1. Conectar Meta: Facebook, Instagram y WhatsApp Business

La conexión se realiza mediante el inicio de sesión oficial de **Meta Business Suite (OAuth 2.0)** en un solo flujo:

1. **Facebook Page (Messenger y Comentarios)**
   - Haz clic en **"Conectar con Facebook"** dentro de la tarjeta de Facebook.
   - Inicia sesión con tu cuenta de Facebook que tenga rol de **Administrador (Control total)** sobre la Fan Page de la inmobiliaria o desarrollo.
   - Selecciona la **Página de Facebook** y autoriza los permisos de mensajería y lectura de comentarios.
   - *¿Qué activa esto?* Respuesta automática en Messenger y contestación a comentarios en publicaciones orgánicas o anuncios.

2. **Instagram Business (DMs, Historias y Comment-to-DM)**
   - **Requisito previo**: Tu cuenta de Instagram debe ser **Profesional (Empresa o Creador)** y estar vinculada a tu Página de Facebook en *Meta Business Suite > Configuración > Cuentas de Instagram*.
   - En la app, haz clic en **"Vincular Instagram"** y selecciona la cuenta profesional.
   - En Instagram móvil, verifica que esté activa la opción: *Configuración y privacidad > Mensajes y respuestas a historias > Controles de mensajes > **Permitir acceso a los mensajes** (Herramientas conectadas)*.
   - *¿Qué activa esto?* Respuesta inmediata por DM, reacciones a menciones en Stories y envío automático de brochure por DM cuando alguien comenta una palabra clave (ej. `INFO`, `PRECIO`, `TORRE`) en un Reel.

3. **WhatsApp Business Cloud API (Ventana 24h y Plantillas HSM)**
   - Haz clic en **"Conectar WhatsApp Cloud API"** para abrir el *Embedded Signup* oficial de Meta.
   - Selecciona tu **Portafolio Comercial (Business Manager)** y crea o elige tu perfil de WhatsApp Business.
   - Ingresa el **número telefónico** dedicado para el asistente (no debe estar activo en la app normal de WhatsApp del celular; si lo está, elimínalo primero de la app móvil para migrarlo a Cloud API) y valida el código SMS o llamada de 6 dígitos.
   - **Regla de Oro de Meta (Ventana de 24h)**:
     - Si el cliente escribió hace **menos de 24 horas**, el Agente IA puede conversar libremente (`Texto libre IA`).
     - Si pasaron **más de 24 horas** (por ejemplo, en los intentos 2 al 10 del seguimiento de 35 días), el sistema utiliza automáticamente una **Plantilla Oficial Aprobada (HSM)** para reabrir la conversación sin bloqueos.

---

### 2.3. Conectar LinkedIn (Página de Empresa y Lead Gen Forms)

Ideal para captar inversionistas patrimoniales, brokers y perfiles corporativos:

1. Ve a **1. Conectar Canales > sección LinkedIn & B2B**.
2. Haz clic en **"Conectar LinkedIn Campaign Manager / Company Page"**.
3. Autoriza tu cuenta con permisos de *Administrador de Página* o *Gestor de Formularios de Clientes Potenciales (`r_ads_leadgen_automation`)*.
4. Copia o activa el **Webhook de LinkedIn Lead Gen** que aparece en pantalla (también compatible con puente directo en Make / Zapier si manejas múltiples cuentas de agencia).
5. Cada vez que un inversionista envíe sus datos en un anuncio de LinkedIn o escriba a la página, entrará directamente al **Intento 1 (Llamada IA + WhatsApp + Correo)** con la etiqueta `origen: LinkedIn`.

---

### 2.3. Conectar Página Web (Sitio + SEO / AEO) y Portales Inmobiliarios

Conecta tu sitio web (`agency4realestate.com` o landing pages de desarrollos) y portales inmobiliarios en 2 minutos:

1. **Widget de Chat IA y Captura en tu Sitio Web**
   - En **1. Conectar Canales > Página Web & Portales**, copia el **Snippet JS de Webchat** y pégalo antes de la etiqueta `</body>` de tu sitio web (WordPress, Elementor, Webflow o HTML).
   - El widget detecta automáticamente si el visitante llegó por **SEO tradicional (Google/Bing)** o por un **Motor de Respuesta IA (AEO: ChatGPT, Perplexity, Gemini, Claude)** leyendo el `referrer` y los parámetros de entrada.

2. **Formularios Web (Elementor, Contact Form 7, HubSpot, Webflow)**
   - Copia la **URL de Webhook de Entrada (`Inbound Lead Webhook`)** que te da la plataforma:
     `https://api.agency4realestate.com/v1/webhooks/inbound/a4r-mexico`
   - En tu formulario de Elementor o WordPress, añade una acción **"Webhook"** al enviar el formulario y pega esa URL.
   - Mapea los campos básicos: `name` (Nombre), `phone` (Teléfono con lada, ej. `+52...`), `email` (Correo), `development` (Desarrollo de interés) y `utm_source`.

3. **Portales Inmobiliarios (Inmuebles24, Lamudi, Propiedades.com, Vivanuncios)**
   - En el panel de tu portal inmobiliario, configura la **Notificación de Leads por Webhook** o reenvío automático de fichas al correo/endpoint de ingesta del cliente en la plataforma.
   - El sistema extrae nombre, teléfono, correo e inmueble consultado y dispara la llamada IA en menos de 60 segundos.

---

### 2.4. Conectar Meta Ads y Google Ads (Con Atribución Completa hasta la Firma)

Para que tu CRM sepa exactamente **qué campaña, conjunto de anuncios y anuncio** trajo cada cita y cada venta:

#### A. Meta Ads (Facebook & Instagram Ads)
Tienes 2 modalidades que funcionan simultáneamente:
1. **Anuncios Click-to-WhatsApp / Click-to-Messenger / Click-to-Instagram DM**:
   - En el Administrador de Anuncios de Meta, crea una campaña con destino **Apps de mensajería** y selecciona el WhatsApp, Instagram o Facebook conectado en el paso 2.1.
   - En la sección **Parámetros de URL / Ref**, añade: `utm_source=meta_ads&utm_campaign={{campaign.name}}&utm_content={{ad.name}}`.
   - Cuando el prospecto envíe el primer mensaje, la plataforma lee el objeto `referral` oficial de Meta (`ad_id`, `ad_title`, `campaign_name`) y lo guarda en la ficha del comprador.
2. **Anuncios de Clientes Potenciales (Meta Instant Forms / Lead Ads)**:
   - En **1. Conectar Canales > Meta Ads & Google Ads**, activa **"Sincronizar Formularios Instantáneos (`leadgen`)"** y selecciona tu Cuenta Publicitaria y formularios activos.
   - Al instante en que alguien llena el formulario en Facebook o Instagram, entra al flujo de 35 días sin tener que descargar ningún Excel ni CSV.

#### B. Google Ads (Search, Performance Max, YouTube y Demand Gen)
1. **Extensión de Formularios de Clientes Potenciales (Google Ads Lead Form Assets)**:
   - En tu cuenta de **Google Ads**, abre tu campaña > *Recursos (Assets) > Formularios de clientes potenciales*.
   - Baja hasta **"Otras opciones de integración de datos" (Webhook)**.
   - Pega la **URL de Webhook para Google Ads** y la **Clave (Google Key)** que te muestra la pestaña **1. Conectar Canales > Meta Ads & Google Ads**.
   - Haz clic en **"Enviar datos de prueba"** en Google Ads para verificar que el estado cambie a `Recibido (200 OK)`.
2. **Landing Pages de Google Ads (Búsqueda / PMax)**:
   - En Google Ads > *Configuración de la cuenta > Seguimiento*, coloca la plantilla de seguimiento:
     `{lpurl}?utm_source=google_ads&utm_medium=cpc&utm_campaign={campaignid}&utm_term={keyword}&gclid={gclid}`
   - Tu formulario web enviará automáticamente el `gclid` y la palabra clave junto con el lead para que al agendar o firmar en el CRM se atribuya a la campaña exacta de Google Ads.

---

### 2.5. Conectar Google Calendar, Gmail, Voz IA (Synthflow) y tu CRM

En el menú izquierdo, entra a **5. Configuración API** (`Configuración API`):
1. **Cerebro IA (Google Gemini API)**: Pega tu `GEMINI_API_KEY` para habilitar el razonamiento conversacional y el simulador en vivo.
2. **Voz IA (Synthflow / ElevenLabs)** y **Gmail (OAuth / SMTP)**: Configura el ID del asistente de voz inmobiliario y la cuenta de correo desde donde saldrán las fichas técnicas.
3. **Google Calendar**: Conecta el calendario del equipo de asesores para que la IA verifique horarios libres antes de confirmar una visita.
4. **Webhook Saliente hacia tu CRM (A4R / Orbit / HubSpot / Pipedrive)**:
   - Ingresa la URL del endpoint de tu CRM y el `Bearer Token` de seguridad.
   - Puedes auditar cada paquete JSON enviado en la pestaña **3. Eventos al CRM** (`Monitor de Eventos Enviados al CRM`).

---

## 3. Cómo Crear y Personalizar Flujos o Automatizaciones

Entra en el menú izquierdo a **2. Flujo de Seguimiento** (`Flujo de Seguimiento`). El constructor visual está diseñado para que cualquier persona del equipo comercial pueda ajustarlo sin conocimientos técnicos.

### 3.1. Ajustes Rápidos con 1 Clic (Barra Superior del Lienzo)
Sin necesidad de mover cables ni editar bloques complejos, en la barra superior tienes dos controles directos:
- **Activar o Desactivar Canales de Seguimiento (`Canales Activos`)**:
  - Haz clic en los botones **`[✓] Llamadas IA`**, **`[✓] WhatsApp IA`** o **`[✓] Correo`**.
  - *Ejemplo*: Si para un desarrollo en preventa solo quieres enviar **WhatsApp IA + Correo** (sin llamadas telefónicas), desmarca **`Llamadas IA`** con un clic y todo el flujo de 35 días desactivará las llamadas automáticamente.
- **Cambiar los Días de Espera entre Intentos (`Espera`)**:
  - Haz clic en **`1d`**, **`2d`**, **`3d`** o **`5d`** en la barra superior.
  - Esto actualiza de inmediato todos los bloques de espera del seguimiento para hacer tu cadencia más intensiva (cada 1 o 2 días) o más espaciada (cada 5 días).

### 3.2. Cómo Editar el Mensaje, Guion de Llamada o Prompt de un Paso
1. Haz **clic sobre cualquier tarjeta (nodo)** del lienzo (por ejemplo: *Intento 1: Llamada + WA + Correo* o *Calificación y Cita Calendar*).
2. A la derecha se abrirá el **Panel Inspector del Paso**.
3. Ahí puedes modificar:
   - **Instrucciones del Agente IA (Prompt)**: Qué desarrollo ofrece, precios desde qué monto, ubicación, amenidades y preguntas de filtrado.
   - **Mensaje de WhatsApp / Plantilla HSM**: El texto o nombre de la plantilla aprobada (`seguimiento_inmobiliario_hsm_1`) que se envía si el cliente lleva más de 24 horas sin responder.
   - **Días de Espera individuales**: Si quieres que el Intento 2 espere 2 días pero el Intento 5 espere 5 días, cámbialo directamente en ese nodo.

### 3.3. Cómo Añadir Nuevos Pasos y Conectar Bloques
1. Haz clic en el botón amarillo **`+ Añadir Paso`** arriba a la derecha del lienzo.
2. Elige qué tipo de bloque deseas agregar:
   - **Canal de Entrada (Trigger)**: Para escuchar un canal o campaña específica.
   - **Agente IA (Cerebro / Calificación / Llamada)**: Para conversar, calificar o agendar en Calendar.
   - **Mensaje WhatsApp / Plantilla HSM**: Para enviar un mensaje directo, PDF o plantilla oficial.
   - **Espera (Delay en días/horas)**: Para pausar el flujo antes del siguiente toque.
   - **Condición (Filtro Sí / No)**: Para dividir el camino según el presupuesto, si contestó la llamada o si ya agendó cita.
   - **Acción CRM (Webhook)**: Para notificar un cambio de etapa a tu CRM.
3. **¿Cómo unir dos pasos?**:
   - Haz clic en el **círculo de salida (derecha)** de un bloque y arrastra el cable hasta el **círculo de entrada (izquierda)** del siguiente bloque (o haz clic primero en el círculo de salida y luego clic en el bloque destino).
   - Para **eliminar un cable**, pasa el mouse sobre la línea y haz clic en el botón rojo **`✕`** en el centro del cable.

---

### 3.4. Recetas de Automatizaciones Listas para Crear o Adaptar

Puedes crear distintos flujos (o añadir ramas a tu flujo actual) según el objetivo:

| Caso de Uso / Automatización | ¿Cómo configurarlo en el Constructor Visual? |
| :--- | :--- |
| **1. Flujo de 35 Días para Leads de Meta Ads y Google Ads** | **(Ya preconfigurado en el cliente `A4R · Agency for Real Estate México`)**: Conecta los 6 canales de entrada $\rightarrow$ *Intento 1 (< 60s)* $\rightarrow$ *Espera 3d* $\rightarrow$ *Intento 2* $\rightarrow$ *Intentos 3 al 10* $\rightarrow$ *Agendamiento en Google Calendar* $\rightarrow$ *Webhook al CRM*. |
| **2. Autorespuesta a Comentarios en Instagram (`Comment-to-DM`)** | Usa la plantilla de **Captación Redes** o añade un bloque *Trigger: Comentario en Instagram* con palabra clave (`INFO`, `BROCHURE`, `PRECIO`) $\rightarrow$ conecta a un bloque *Respuesta Pública en Comentario* + *DM con Brochure PDF y pregunta de calificación*. |
| **3. Reactivación de Base de Datos Fría (> 24h en WhatsApp)** | Añade un bloque *Mensaje WhatsApp* configurado en modo **Plantilla HSM (`fuera de ventana 24h`)** $\rightarrow$ conecta a un bloque *Condición (¿Respondió?)* $\rightarrow$ Si responde **Sí**, pasa al *Agente IA Calificador + Calendar*; si **No**, espera `5d` y envía correo final. |
| **4. Filtro de Inversionistas VIP (LinkedIn / Preventa)** | Desde el bloque de entrada *LinkedIn / Web*, conecta a un *Agente IA Calificador* que pregunte si busca inversión patrimonial o contado $\rightarrow$ añade una *Condición (`presupuesto > $5M MXN`)* $\rightarrow$ en la salida **Sí**, dispara inmediatamente *Webhook al CRM con prioridad `VIP_INVERSIONISTA`* y asigna cita prioritaria. |

---

## 4. Cómo Probar tu Flujo antes de Salir en Vivo

1. Dentro de **2. Flujo de Seguimiento**, haz clic en el botón **`Probar Flujo IA`** (arriba a la derecha).
2. Se abrirá el **Simulador Interactivo** a la derecha.
3. Escribe como si fueras un comprador real (ej. *"Hola, vi el anuncio en Instagram del desarrollo en Preventa, ¿qué precios tienen y puedo visitarlo el jueves?"*).
4. Verás cómo el **Agente IA** responde en tiempo real, califica al comprador y cómo en la pestaña **3. Eventos al CRM** se registra el paquete JSON exacto que recibe tu CRM.

---

## 5. Guía de las 5 Herramientas Comerciales de Alta Conversión

Para acelerar el cierre de operaciones inmobiliarias y optimizar la productividad de los brokers y directores de ventas, A4R integra 5 herramientas de aceleración comercial nativas:

---

### 5.1. Generador de Códigos QR y Enlaces Directos WhatsApp
- **¿Dónde encontrarlo?**: Menú lateral > **Hub de Conexiones** > pestaña **Generador QR & Enlaces**.
- **Funcionalidad**:
  - Permite vincular el número de WhatsApp comercial de la agencia o de cada desarrollo inmobiliario y redactar un **Mensaje Prellenado Inteligente** (ej. *"Hola, estoy en la valla del desarrollo en preventa y quiero la ficha técnica y lista de precios"*).
  - Genera automáticamente un enlace universal `https://wa.me/...`.
  - Genera un **Código QR dinámico de alta fidelidad** con descarga inmediata en dos formatos:
    - **SVG Vectorial**: Para imprenta profesional, vallas publicitarias en obra, pendones de showroom, lonas y material POP de ventas (escalable al 100% sin pérdida de resolución).
    - **PNG de Alta Resolución**: Para brochures digitales en PDF, presentaciones para inversionistas o publicaciones en redes sociales.
  - Botón de **Copiar Enlace** para insertar en campañas de Instagram Stories, TikTok Ads o portales inmobiliarios.

---

### 5.2. Notas Internas Privadas de Asesor (Colaboración Confidencial de Equipo)
- **¿Dónde encontrarlo?**: En la **Bandeja en Vivo (`Live Inbox`)**, dentro de cualquier conversación activa.
- **Funcionalidad**:
  - En la parte inferior del chat, el asesor puede alternar entre el modo **Mensaje WhatsApp (verde)** y el modo **Nota Interna (ámbar con candado)**.
  - Al registrar una nota interna, el mensaje se almacena con fondo ámbar distintivo, icono de candado y etiqueta `Nota Interna (Privado / Equipo)`.
  - **Confidencialidad Garantizada**: Estas notas **NUNCA** se envían al comprador ni a WhatsApp. Son 100% privadas para los brokers, gerentes de ventas y coordinadores.
  - **Casos de uso**: Anotar si el comprador tiene pre-autorización de crédito bancario o Infonavit, ofertas contrapropuesta verbales, objeciones sobre amenidades o indicaciones para el asesor que atenderá la visita en showroom.

---

### 5.3. Respuestas Rápidas con Atajos de Teclado (`/`) y Variables Dinámicas
- **¿Dónde encontrarlo?**: En el campo de redacción de la **Bandeja en Vivo (`Live Inbox`)**.
- **Funcionalidad**:
  - El broker escribe `/` y de inmediato se abre un menú desplegable con todas las plantillas inmobiliarias preconfiguradas.
  - Puede filtrar tecleando el atajo (ej. `/precio`, `/ubicacion`, `/cuenta_apartado`, `/requisitos_credito`) y confirmar con las flechas `↑` `↓` y `Enter` o `Tab`.
  - **Variables Dinámicas Autocompletadas en Tiempo Real**:
    - `{nombre}`: Nombre completo del prospecto (ej. *Ing. Roberto Sánchez*).
    - `{primer_nombre}`: Primer nombre para trato cálido (ej. *Roberto*).
    - `{empresa}`: Desarrollo o inmobiliaria asignada (ej. *Torre Alvear Preventa*).
    - `{asesor}`: Nombre del asesor inmobiliario activo en la plataforma.
  - **Gestor de Plantillas CRUD**: Con el botón de rayo `⚡ Plantillas`, cualquier gerente de ventas puede crear, editar o eliminar respuestas rápidas en segundos.

---

### 5.4. Etiquetas Dinámicas (`#Tags`) y Filtros Multi-Criterio en Kanban
- **¿Dónde encontrarlo?**: En las tarjetas del **Pipeline Kanban**, en la **Ficha CRM** del Live Inbox y en el botón **Gestionar Etiquetas**.
- **Funcionalidad**:
  - Permite etiquetar prospectos con una paleta de 8 colores distintivos (Esmeralda, Azul, Violeta, Ámbar, Rosa, Índigo, Naranja y Slate).
  - Ejemplos inmobiliarios de alta conversión: `#Inversionista`, `#VIP`, `#Credito-Aprobado`, `#Visita-Showroom`, `#Preventa-Fase-1`, `#Contado`.
  - En el **Pipeline Kanban**, la barra superior incluye filtros dinámicos por etiqueta. Al hacer clic en una o varias etiquetas, el embudo filtra al instante para revisar exclusivamente los prospectos que cumplen esos criterios de compra.

---

### 5.5. Automatización de Reactivación de Leads Fríos (`Follow-up Drip`)
- **¿Dónde encontrarlo?**: Menú lateral > **Hub de Conexiones** > pestaña **Reactivación Fríos (Drip)**, y en la Ficha CRM del Live Inbox.
- **Funcionalidad**:
  - Resuelve la pérdida habitual del 60% al 70% de compradores que no contestan tras recibir el primer catálogo o lista de precios.
  - **Cadencia Inmobiliaria Escalonada**:
    - **Toque 1 (a las 2 horas)**: Mensaje sutil preguntando si pudo abrir la ficha técnica o tiene dudas de metrajes.
    - **Toque 2 (a las 24 horas)**: Envío de video recorrido del showroom o aviso de pocas unidades con descuento de preventa.
    - **Toque 3 (a las 48 horas)**: Propuesta cordial de coordinar una visita virtual o presencial de 15 minutos.
  - **Mecanismos de Protección y Guardrails**:
    - *Autocancelación Instantánea*: En el instante en que el comprador responde cualquier mensaje, la secuencia se cancela automáticamente.
    - *Exclusión de Etapas Protegidas*: Prospectos en `Cita Agendada`, `Ganado`, `Cerrado` o `Descartado` están blindados de recibir mensajes automáticos.
    - *Dossier de Control en Live Inbox*: En la ficha lateral del prospecto, el asesor puede supervisar el estado del Drip, pausarlo o presionar **"⚡ Disparar Siguiente Toque Ahora"** para reenganchar al comprador de inmediato.

---

## 6. Módulo Prospectador Web (Outbound & Reactivación) y Configuración de Google Maps API

La plataforma se divide en dos grandes entornos operativos administrables:
1. **Asesor Comercial (Inbound)**: Atención, cualificación y agendamiento en calendario de prospectos que ya escriben o llegan por campañas de Meta Ads, Google Ads o Web.
2. **Prospectador Web (Outbound)**: Salir a buscar activamente clientes potenciales en bases de datos anteriores, Google Maps y redes sociales (LinkedIn, Instagram).

---

### 6.1. ¿Dónde Colocar y Configurar la API Key de Google Maps?

Para utilizar el buscador de comercios y empresas locales con datos en vivo de Google Cloud, tienes **2 ubicaciones sincronizadas en la plataforma**:

1. **Ubicación Principal (Hub de Conexiones)**:
   - Ve al menú lateral izquierdo > **Hub de Conexiones**.
   - En el directorio lateral, selecciona la pestaña **Google Maps Places API**.
   - Pega tu clave de API (empieza por `AIzaSy...`) en el campo correspondiente.
   - Haz clic en el botón azul **"Guardar Clave"**. La plataforma validará y almacenará la clave tanto en tu base de datos dedicada como en tu navegador.

2. **Ubicación Directa en el Prospectador Web**:
   - Entra al menú lateral > **Prospectador Web** > pestaña **Búsqueda Google Maps & Redes**.
   - En el banner superior azul de crédito gratuito, haz clic en el botón **"⚙️ Configurar Google API Key"**.
   - Escribe tu clave y presiona **"Guardar"**.

> [!TIP]
> **Beneficio de $200 USD Mensuales Gratuitos en Google Cloud**:
> Todas las cuentas de Google Cloud cuentan con **$200 USD de crédito libre mensual recurrente**. Una búsqueda de lugares en *Places API (New)* cuesta aproximadamente $0.032 USD, lo que permite realizar entre **5,000 y 10,000 búsquedas mensuales de negocios de forma 100% gratuita**.
> 
> *¿No tienes API Key todavía?* No te preocupes: el sistema incluye un **Modo Local B2B Verificado** totalmente operativo que te permite prospectar de inmediato sin necesidad de ingresar una clave externa.

#### Paso a paso para obtener tu Google Maps API Key:
1. Abre [console.cloud.google.com](https://console.cloud.google.com) e inicia sesión con tu cuenta de Google.
2. Crea un proyecto (ej. *"Prospección Comercial A4R"*).
3. Ve a **APIs y servicios ➔ Biblioteca**, busca **"Places API (New)"** y haz clic en **Habilitar**.
4. Ve a **APIs y servicios ➔ Credenciales**, haz clic en **+ Crear credenciales ➔ Clave de API**.
5. Copia la clave generada (`AIzaSy...`) y pégala en la plataforma.
6. *(Recomendado por seguridad)*: Haz clic en **Restringir clave** y selecciona únicamente la API **Places API**.

---

### 6.2. Reactivador de Bases de Datos Pasadas
- **Propósito**: Despertar listas de contactos antiguas o bases de datos de clientes inactivos para reengancharlos con ofertas actuales.
- **Cómo usarlo**:
  - En **Prospectador Web > Reactivador Bases de Datos**, haz clic en **"Cargar Lista de Contactos"**.
  - Puedes subir un archivo **CSV / Excel** o simplemente pegar el texto copiado de una hoja de cálculo.
  - El sistema detecta y mapea automáticamente: *Nombre*, *Teléfono*, *Correo*, *Empresa/Nicho* y *Ciudad*.
  - Filtra o selecciona prospectos con casillas de verificación masivas.
  - Selecciona el guion comercial de reactivación y presiona **"🚀 Iniciar Reactivación Escalonada con IA"**.

---

### 6.3. Búsqueda de Negocios en Google Maps B2B y Redes Sociales
- **Buscador Google Maps B2B**:
  - Selecciona la categoría o nicho (Barberías, Clínicas Dentales, Inmobiliarias, Talleres, Restaurantes o Nicho Personalizado).
  - Elige la ciudad objetivo (ej. Caracas, Valencia, Cancún, Tulum, Polanco, Madrid, Bogotá) y el radio de búsqueda (2 a 50 km).
  - Presiona **"🔍 Buscar Negocios en Google Maps"**.
  - Obtendrás una lista detallada con nombre comercial, categoría, calificación ⭐, dirección física, teléfono y enlace directo a Google Maps.
  - Dispones de botones de un clic para **"💬 Contactar por WhatsApp"** o **"Guardar como Lead"**.
- **Prospección en Redes (LinkedIn, Instagram, Facebook)**:
  - Generador de consultas booleanas (Google X-Ray) para localizar dueños de negocio, brokers, directores comerciales o perfiles de alto valor.
  - Formulario express de captura rápida para guardar perfiles encontrados con sus datos y notas de prospección.

---

### 6.4. Biblioteca de Guiones de Venta (Playbooks de Prospección)
- Incluye plantillas comerciales probadas para:
  - **Barberías y Cuidado Personal**: Campañas de fidelización, promociones de fin de año o reactivación tras 30 días sin corte.
  - **Inmobiliaria & Preventas (A4R)**: Captación de inversionistas patrimoniales para departamentos y preventas de alta plusvalía en Cancún, Tulum o CDMX.
  - **Clínicas y Odontología**: Diagnóstico digital, profilaxis o chequeos preventivos.
  - **Agencias & Consultoras B2B**: Presentación de servicios de automatización con agentes de IA y generación de leads.
- **Editor de Guiones con Variables**: Permite crear y modificar textos utilizando etiquetas dinámicas `{nombre}`, `{empresa}`, `{nicho}`, `{ciudad}`, `{asesor}` con previsualización en tiempo real estilo WhatsApp.

---

### 6.5. Tareas Programadas y Cadencia Anti-Bloqueo
- **Protección Anti-Baneo**: Los envíos automatizados incorporan un retardo aleatorio programable (*jitter* entre 45 y 120 segundos entre mensajes) para imitar el comportamiento humano y prevenir suspensiones en WhatsApp.
- **Horarios de Operación**: Configuración de franja horaria permitida (ej. 09:00 a 18:00) para no contactar fuera de horas comerciales.
- **Monitor en Vivo**: Registro de actividad en tiempo real (*live log*) con contador de prospectos enviados, pendientes y tasa de respuesta.

---

### 6.6. Transferencia Inmediata hacia el Asesor Comercial (Inbound)
Cada contacto descubierto o reactivado en el Prospectador cuenta con el botón:
> **`➕ Transferir a Asesor Comercial (Pipeline Inbound)`**

Al presionarlo:
1. El prospecto se transforma en un **Lead Oficial del Pipeline Inbound** con la etiqueta `#Prospectado`.
2. Se asigna la etapa CRM elegida (*Nuevo*, *Cualificando*, etc.).
3. Se abre automáticamente la **Bandeja Omnicanal (`Live Inbox`)** para que el asesor humano continúe el seguimiento personalizado, registre notas internas y agende en Google Calendar.

---

## 7. Planes Comerciales, Módulos Habilitados y Acceso Super Administrador

### 7.1. Cómo Ingresar al Modo Super Administrador
La plataforma cuenta con un rol maestro exclusivo de administración (`super_admin`) que permite gestionar las cuentas de clientes, sus bases de datos independientes, sus planes comerciales y la habilitación de módulos.

#### Pasos para iniciar sesión como Super Administrador:
1. Dirígete a la parte inferior del menú lateral izquierdo (o en el botón superior `[Cliente]` / `[Admin]` en dispositivos móviles).
2. Haz clic sobre la tarjeta de sesión donde dice **`Acceso Cliente` &rarr; `Cambiar`**.
3. Se abrirá la ventana emergente de autenticación (**Acceso a la Plataforma ARM**).
4. Puedes hacer clic en el botón de acceso rápido **👑 Super Admin** para auto-completar los datos o ingresarlos manualmente:
   - **Correo Electrónico**: `admin@plataforma.com` (o cualquier correo que contenga la palabra `admin`, como `admin@chatnova.ia` o `admin@a4r.com`).
   - **Contraseña**: `admin2026` (o la definida en la variable de entorno `SUPER_ADMIN_PASSWORD`).
5. Presiona **"Entrar a la Plataforma"**.
6. Una vez dentro:
   - El indicador del pie del sidebar cambiará a **`Modo Super Admin`** con escudo dorado (`ShieldCheck`).
   - Aparecerá la pestaña exclusiva **`🏢 Clientes & Planes BD`** (`tenants`) en el menú de navegación.
   - Podrás inspeccionar cualquier cliente, cambiar de espacio de trabajo o descargar/restaurar sus bases de datos.

---

### 7.2. Catálogo de Planes Comerciales
Para la venta del software como servicio (SaaS / White-Label), el sistema incorpora 4 niveles de suscripción prediseñados:

| Nivel de Plan | Precio Sugerido | Módulos Incluidos | Público Objetivo |
| :--- | :---: | :--- | :--- |
| **Plan Starter** | **$29 USD/mes** | • Bandeja Omnicanal Inbound<br>• Pipeline Comercial Kanban | Agentes independientes y brokers que sólo requieren centralizar WhatsApp y atender prospectos manualmente. |
| **Plan Pro / Growth** | **$79 USD/mes** | • Todo lo del Plan Starter<br>• Prospectador Web Outbound (Maps, Bases, Redes)<br>• Estudio del Agente IA (Gemini 2.5 Flash)<br>• Tareas programadas con retardo anti-bloqueo | Inmobiliarias, barberías, consultorios y negocios que buscan prospectar activamente y automatizar respuestas 24/7. |
| **Plan Enterprise / Agencia** | **$149 USD/mes** | • Todo lo del Plan Pro<br>• Hub de Conexiones Ads (Meta, Google, TikTok)<br>• Sincronización Webhooks CRM (Odoo / Perfex)<br>• Google Maps Places API sin restricciones<br>• Marca Blanca (White-Label) completa con logo propio | Firmas inmobiliarias consolidadas, franquicias y agencias que manejan campañas de pauta publicitaria y CRM central. |
| **Plan Personalizado (Custom)** | **A Medida** | • Cualquier combinación selectiva de módulos elegida por el Super Administrador | Acuerdos comerciales a la medida donde el cliente contrata módulos específicos según su presupuesto. |

---

### 7.3. Habilitación y Deshabilitación de Módulos por Cliente
El Super Administrador tiene control total para encender o apagar cualquiera de los **5 módulos** de la plataforma para cada cliente:

1. **Bandeja Omnicanal (Live Inbox)**: Atención en tiempo real de WhatsApp y Web con modo híbrido asesor + bot.
2. **Pipeline Comercial Kanban**: Tablero de tratos con etapas de venta, filtros por canal y métricas.
3. **Prospectador Web Outbound**: Búsqueda en Google Maps B2B, reactivador de bases de datos pasadas y guiones de venta.
4. **Estudio del Agente IA**: Calibrador de prompts, preguntas de cualificación autónoma y FAQs con Gemini 2.5 Flash.
5. **Hub de Conexiones & Ads**: Conexión con Meta Ads, Google Ads, TikTok Ads, Webhooks CRM y Google Maps API Key.

#### Opciones para modificar los módulos:
- **Botón Rápido en Tarjeta**: En el panel de **Clientes & Planes BD**, cada cliente muestra sus módulos activos con iconos verdes y rojos. Pulsa el botón **`[⚡ Habilitar Módulos & Planes]`** para abrir el gestor rápido, seleccionar un plan predefinido o activar/desactivar interruptores con un clic.
- **Formulario de Creación / Edición Completo**: Al crear un cliente nuevo o pulsar **`Logo, Color & Acceso`**, dispones de la sección completa para seleccionar el plan y activar los módulos correspondientes.

---

### 7.4. Experiencia del Cliente ante Módulos Bloqueados
Cuando un cliente inicia sesión con una cuenta que tiene módulos deshabilitados (por ejemplo, un cliente en *Plan Starter*):
1. **Navegación Visual**: Las pestañas de los módulos no incluidos muestran un icono de candado **`🔒 Plan Pro`** o **`🔒 Enterprise`**.
2. **Pantalla Interactiva de Upgrade**: Si el cliente hace clic en una pestaña bloqueada (ej. *Prospectador Web*), la plataforma no genera errores ni pantallas en blanco; muestra una vista moderna y persuasiva (**`UpgradeRequiredView`**) con:
   - Explicación de las capacidades y beneficios del módulo.
   - Plan actual del cliente vs. Plan requerido para desbloquearlo.
   - Botón directo para **"Solicitar Actualización a la Agencia"** (vía WhatsApp) y botón para volver a su Bandeja Omnicanal.
3. **Modo Super Admin Transparente**: Cuando el Super Administrador inspecciona el espacio de trabajo de un cliente con módulos desactivados, el administrador mantiene acceso total para configurar o demostrar la herramienta, mostrando la etiqueta indicativa `(Inactivo en cliente)`.



