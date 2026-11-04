# Manual del Usuario: Sistema Comercial IA (A4R · Agency for Real Estate)

> **"Muchos canales. Una sola operación."**
> Este manual explica paso a paso cómo funciona tu asistente comercial omnicanal, cómo conectar **Meta (Facebook, Instagram y WhatsApp)**, **LinkedIn**, **Página Web (Sitio + SEO/AEO y Portales)**, **Meta Ads y Google Ads**, y cómo **crear o modificar flujos y automatizaciones** para distintos escenarios comerciales sin programar.

---

## 1. ¿Cómo funciona el Sistema Comercial IA?

La plataforma unifica la captación, el contacto inmediato en menos de 60 segundos, el seguimiento multicanal durante 35 días, el agendamiento en calendario y el reporte en tiempo real hacia tu CRM en **4 etapas automáticas**:

1. **Entrada Unificada de 6 Canales (Con Atribución de Origen)**
   - **WhatsApp Business Cloud API**: Mensajes directos, códigos QR en desarrollos y botones Click-to-WhatsApp.
   - **Instagram Business**: Mensajes Directos (DM), respuestas a historias y comentarios en Reels/Posts (`Comment-to-DM`).
   - **Facebook Messenger & Lead Ads**: Mensajes de fanpage y formularios nativos de clientes potenciales.
   - **LinkedIn**: Formularios de generación de leads (`Lead Gen Forms`) y mensajes de página corporativa para inversionistas.
   - **Página Web (Sitio + SEO / AEO)**: Formularios de contacto, chat web y tráfico captado por motores de búsqueda y motores de respuesta IA (*Answer Engine Optimization*).
   - **Portales Inmobiliarios y Campañas (Meta Ads & Google Ads)**: Leads provenientes de *Inmuebles24*, *Lamudi*, *Propiedades.com*, *Google Search/PMax* y *Meta Ads*, conservando su etiqueta exacta de campaña (`utm_source`, `utm_campaign`, `ad_id`, `gclid`) desde el primer clic hasta la **Firma**.

2. **Secuencia IA Multicanal (Ciclo de Seguimiento de 35 Días)**
   - **Intento 1 (Inmediato < 60s)**: Apenas entra el lead por cualquiera de los 6 canales, la IA realiza una **Llamada Telefónica IA (Synthflow)** para calificar presupuesto, zona e intención. Si no contesta o solicita información escrita, envía **WhatsApp IA (Gemini)** + **Correo Electrónico (Gmail)** con el brochure del desarrollo.
   - **Intentos 2 al 10 (Días 3 al 35)**: Si el prospecto no contesta o pide que lo contacten después, el bloque de **Espera Configurable (`1d`, `2d`, `3d` o `5d`)** aguarda el tiempo elegido y vuelve a intentar por Llamada IA, WhatsApp (usando plantillas oficiales HSM si pasaron más de 24 horas) y Correo hasta lograr respuesta o completar los 35 días.

3. **Calificación y Agendamiento Automático (Google Calendar)**
   - Cuando el comprador muestra interés real, el **Agente IA Calificador** consulta la disponibilidad real de tu equipo en **Google Calendar**, agenda la cita o visita al desarrollo y envía el enlace de confirmación.

4. **Sincronización en Tiempo Real con tu CRM (Webhook Saliente A4R / Orbit)**
   - Tu plataforma **no reemplaza tu CRM**, sino que lo alimenta automáticamente. Cada evento (`lead.ingested`, `call.attempt.completed`, `whatsapp.template.sent`, `appointment.booked`, `deal.stage.updated`) se dispara por **Webhook HTTP POST JSON** a tu CRM para que los directores comerciales vean qué canal y qué campaña generó cada cita y cada firma.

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
