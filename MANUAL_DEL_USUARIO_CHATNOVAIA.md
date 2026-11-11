# Manual del Usuario: Sistema Comercial IA (ChatNovaIA)

> **"Muchos canales. Una sola operación."**
> Este manual explica paso a paso cómo funciona tu asistente comercial omnicanal, cómo conectar **Meta (Facebook, Instagram y WhatsApp)**, **LinkedIn**, **Página Web (Sitio + SEO/AEO y Portales)**, **Meta Ads y Google Ads**, y cómo **crear o modificar flujos y automatizaciones** para distintos escenarios comerciales sin programar.

---

## 1. ¿Cómo funciona el Sistema Comercial IA?

La plataforma unifica la captación omnicanal, la respuesta inmediata en menos de 4 segundos, la cualificación natural conversacional, el agendamiento en calendario, la colaboración comercial humana y la reactivación automática de leads fríos en un **Ciclo de Vida Comercial Autónomo de 6 Fases**:

### 1.1. Las 6 Fases del Ciclo de Vida Comercial Autónomo

1. **Fase 01: Ingesta Omnicanal Inteligente & Códigos QR**
   - Captura prospectos en tiempo real desde **WhatsApp Business Cloud API**, **Instagram Direct**, **Facebook Messenger & Lead Ads**, **LinkedIn Lead Gen Forms**, **Página Web (Sitio + SEO/AEO)**, **Portales y Campañas (Meta Ads & Google Ads)**, y **Códigos QR Inteligentes** colocados en vitrinas, stands, folletos o puntos de venta física.
   - Atribución total en cada contacto: preserva `utm_source`, `utm_medium`, `utm_campaign`, `ad_id`, `gclid` y el mensaje prellenado de intención inicial.

2. **Fase 02: Respuesta Ultrarrápida (< 4 seg) con Gemini 2.5 Flash**
   - Apenas entra el prospecto por cualquier canal, el Agente IA saluda y atiende 24/7 sin colas de espera, aplicando el catálogo, personalidad, tono de voz y políticas comerciales oficiales de tu empresa.
   - Si el canal incluye llamadas telefónicas automáticas (Synthflow), se ejecuta el primer contacto vocal en menos de 60 segundos con soporte de voz natural.

3. **Fase 03: Cualificación Natural y Detección de Intención**
   - La IA conversa de manera humana y fluida (sin cuestionarios rígidos ni formularios aburridos) para identificar presupuesto disponible, producto o servicio de interés, urgencia y requerimientos específicos.
   - Clasifica automáticamente el nivel de intención y actualiza la ficha del prospecto en tiempo real.

4. **Fase 04: Agendamiento Autónomo en Calendario**
   - Cuando el prospecto cualifica y desea una cita o demo, la IA consulta la disponibilidad real del equipo en **Google Calendar**, agenda la reunión, genera el enlace de videollamada (Google Meet) o ubicación presencial, y envía la confirmación inmediata por WhatsApp y correo.
   - Mueve al contacto a la etapa de **Cita Agendada** en el Pipeline Kanban.

5. **Fase 05: Asesor Humano, Live Inbox & Cierre Comercial**
   - En cualquier momento un asesor humano puede intervenir con **Pausa de IA en 1 clic** (`Toma de Control Humana`).
   - El equipo cuenta con **Notas Internas Privadas** (anotaciones confidenciales con candado dorado nunca enviadas al cliente), **Respuestas Rápidas con Atajos de teclado (`/`)** con autocompletado de variables (`{nombre}`, `{empresa}`, `{asesor}`) y **Etiquetas Dinámicas (`#Tags`)** para clasificar al lead (`#VIP`, `#Inversionista`, `#Credito-Aprobado`).

6. **Fase 06: Reactivación Automática de Leads Fríos (`Follow-up Drip`)**
   - Si el prospecto deja de contestar tras la propuesta o cualificación inicial, el motor de goteo inteligente dispara toques automáticos escalonados (ej. a las 2h, 24h y 48h o 7 días).
   - **Guardrail de seguridad**: Se cancela de manera inmediata e irrevocable en cuanto el lead vuelve a escribir cualquier mensaje, y excluye automáticamente prospectos que ya compraron o agendaron cita.

---

### 1.2. Mapa de Ruta Visual del Prospecto: De la Captación a la Venta

```
┌─────────────────────────┐
│ 1. ENTRADA OMNICANAL    │  Anuncios en Meta/Google, Webchat, Formulario o QR en Punto Físico
└────────────┬────────────┘
             │ < 4 seg
┌────────────▼────────────┐
│ 2. CONVERSACIÓN IA      │  Gemini 2.5 Flash saluda, califica presupuesto e identifica interés
└────────────┬────────────┘
             │
             ├──────────────────────────────────────────┐
             │ ¿Interés confirmado?                     │ ¿Prospecto inactivo / sin respuesta?
┌────────────▼────────────┐                ┌────────────▼────────────┐
│ 3. AGENDAMIENTO CALENDAR│                │ 4. MOTOR DRIP DE GOTEO  │
│    Cita en Google Meet  │                │    Toques 2h, 24h, 48h  │
└────────────┬────────────┘                └────────────┬────────────┘
             │                                          │ Al responder:
             ├──────────────────────────────────────────┘ ¡Cancela Drip!
┌────────────▼────────────┐
│ 5. CIERRE & CRM         │  Live Inbox, Notas Internas, Atajos '/', Tags y Sync Webhook a CRM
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

### 2.3. Conectar Página Web (Sitio + SEO / AEO) y Formularios de Contacto

Conecta tu sitio web (`chatnova.ia`, tu tienda online o landing pages del negocio) en 2 minutos:

1. **Widget de Chat IA y Captura en tu Sitio Web**
   - En **1. Conectar Canales > Página Web & Portales**, copia el **Snippet JS de Webchat** y pégalo antes de la etiqueta `</body>` de tu sitio web (WordPress, Elementor, Webflow, Shopify o HTML).
   - El widget detecta automáticamente si el visitante llegó por **SEO tradicional (Google/Bing)** o por un **Motor de Respuesta IA (AEO: ChatGPT, Perplexity, Gemini, Claude)** leyendo el `referrer` y los parámetros de entrada.

2. **Formularios Web (Elementor, Contact Form 7, HubSpot, Webflow, Shopify)**
   - Copia la **URL de Webhook de Entrada (`Inbound Lead Webhook`)** que te da la plataforma:
     `https://api.chatnova.ia/v1/webhooks/inbound/{tu-cliente-id}`
   - En tu formulario de Elementor o WordPress, añade una acción **"Webhook"** al enviar el formulario y pega esa URL.
   - Mapea los campos básicos: `name` (Nombre), `phone` (Teléfono con código de país, ej. `+52...`), `email` (Correo), `service` (Servicio, producto o consulta de interés) y `utm_source`.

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

Para maximizar el cierre de ventas y la productividad operativa del equipo de asesores, la plataforma integra 5 herramientas de aceleración comercial nativas:

---

### 5.1. Generador de Códigos QR y Enlaces Directos WhatsApp
- **¿Dónde encontrarlo?**: Menú lateral > **Hub de Conexiones** > pestaña **Generador QR & Enlaces**.
- **Funcionalidad**:
  - Permite ingresar el número de WhatsApp oficial de tu negocio y redactar un **Mensaje Prellenado Inteligente** (ej. *"Hola, vi el anuncio en el centro comercial y quiero información del desarrollo"*).
  - Genera automáticamente un enlace universal `https://wa.me/...`.
  - Genera un **Código QR dinámico de alta fidelidad** con descarga inmediata en dos formatos:
    - **SVG Vectorial**: Para imprenta profesional, vallas publicitarias, viniles de oficina, folletos y fichas técnicas (escalable a cualquier tamaño sin perder nitidez).
    - **PNG de Alta Resolución**: Para insertar en presentaciones PowerPoint, historias de Instagram o catálogos digitales.
  - Botón de **Copiar Enlace** para pegar en la biografía de redes sociales (Instagram, TikTok) o botones web.

---

### 5.2. Notas Internas Privadas de Asesor (Colaboración Segura de Equipo)
- **¿Dónde encontrarlo?**: En la **Bandeja en Vivo (`Live Inbox`)**, dentro de cualquier conversación activa.
- **Funcionalidad**:
  - En la parte inferior del chat, el asesor puede alternar entre el modo **Mensaje WhatsApp (verde)** y el modo **Nota Interna (ámbar con candado)**.
  - Al enviar una nota interna, el mensaje queda grabado con fondo ámbar, icono de candado y etiqueta `Nota Interna (Privado / Equipo)`.
  - **Seguridad Garantizada**: Estas notas **NUNCA** se envían al cliente ni a los servidores de WhatsApp. Son 100% privadas para el equipo comercial interno.
  - **Casos de uso**: Registrar acuerdos de crédito aprobados, objeciones privadas del cliente, preferencias de negociación o indicaciones de un supervisor comercial hacia el asesor de guardia.

---

### 5.3. Respuestas Rápidas con Atajos de Teclado (`/`) y Variables Dinámicas
- **¿Dónde encontrarlo?**: En el campo de texto de la **Bandeja en Vivo (`Live Inbox`)**.
- **Funcionalidad**:
  - El asesor escribe una barra inclinada `/` y de inmediato se abre un menú emergente con todas las plantillas comerciales disponibles.
  - Puede filtrar en tiempo real tecleando la palabra clave (ej. `/precio`, `/horario`, `/cuenta`, `/brochure`) y seleccionar con las flechas del teclado `↑` `↓` y pulsar `Enter` o `Tab`.
  - **Sustitución de Variables en Tiempo Real**:
    - `{nombre}`: Nombre completo del cliente (ej. *Carlos Morales*).
    - `{primer_nombre}`: Primer nombre del cliente (ej. *Carlos*).
    - `{empresa}`: Empresa o desarrollo asignado.
    - `{asesor}`: Nombre del asesor autenticado en la sesión.
  - **Gestor de Plantillas CRUD**: Haciendo clic en el botón de rayo `⚡ Plantillas` sobre el chat, cualquier usuario puede crear nuevas respuestas rápidas, editarlas o borrarlas con atajos personalizados.

---

### 5.4. Etiquetas Dinámicas (`#Tags`) y Filtros Multi-Criterio en Kanban
- **¿Dónde encontrarlo?**: En las tarjetas del **Pipeline Kanban**, en la **Ficha CRM** del Live Inbox y en el botón **Gestionar Etiquetas**.
- **Funcionalidad**:
  - Permite clasificar prospectos mediante etiquetas con colores distintivos (Esmeralda, Azul, Violeta, Ámbar, Rosa, Índigo, Naranja y Slate).
  - Ejemplos de etiquetas de alta conversión: `#VIP`, `#Inversionista`, `#Credito-Aprobado`, `#Revisar-Doc`, `#Preventa-Fase-1`.
  - En el **Pipeline Kanban**, la barra superior incluye filtros dinámicos por etiqueta. Al hacer clic en una o varias etiquetas, el embudo oculta automáticamente los leads que no coincidan, permitiendo a los directores comerciales enfocarse en prospectos de alto valor en segundos.

---

### 5.5. Automatización de Reactivación de Leads Fríos (`Follow-up Drip`)
- **¿Dónde encontrarlo?**: Menú lateral > **Hub de Conexiones** > pestaña **Reactivación Fríos (Drip)**, y en la Ficha CRM del Live Inbox.
- **Funcionalidad**:
  - Diseñado para recuperar el 60% - 70% de prospectos que dejan de responder tras pedir informes iniciales.
  - **Cadencia Escalonada por Defecto**:
    - **Toque 1 (a las 2 horas)**: Recordatorio sutil y cordial para resolver dudas sobre el catálogo enviado.
    - **Toque 2 (a las 24 horas)**: Oferta de valor complementaria (disponibilidad de fechas, video del desarrollo o facilidades de pago).
    - **Toque 3 (a las 48 horas)**: Último toque de cortesía antes de clasificarlo en pausa.
  - **Mecanismos de Protección y Guardrails**:
    - *Autocancelación Instantánea*: En el milisegundo en que el cliente vuelve a escribir por WhatsApp o el chat web, la secuencia se cancela automáticamente para evitar mensajes fuera de lugar.
    - *Exclusión de Etapas Protegidas*: Los prospectos en etapas `Cita Agendada`, `Ganado`, `Cerrado` o `Descartado` están protegidos y nunca recibirán mensajes de goteo.
    - *Dossier de Control en Live Inbox*: En la ficha lateral de cada lead, el asesor puede ver el estado actual del Drip (Activo / Cancelado / Completado), pausarlo con un clic o presionar **"⚡ Disparar Siguiente Toque Ahora"** si desea reactivar la conversación de inmediato.

