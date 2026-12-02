# Jobberson: plataforma de búsqueda de proyectos

> 🇬🇧 **English version:** [README.md](README.md)

Dashboard local para organizar contactos, redactar correos por sector y por idioma, enviarlos desde tu Gmail y seguir las respuestas.
Todo corre en tu computadora. Tus datos no se suben a ningún servidor.

## Qué es de cada persona (y no se comparte)

| Carpeta o archivo | Contenido |
|---|---|
| `.env` | Tu Gmail y tu contraseña de aplicación |
| `profile/` | Tus datos de firma, tus CV en PDF y tus plantillas de correo |
| `data/` | Tus contactos, correos, respuestas y el historial |

Todo lo demás es la app. Para compartirla, ejecuta `npm run package`: genera `release/Jobberson.zip` **sin** ninguna de esas tres cosas.

---

## Recomendado: úsala con un asistente de IA

Jobberson funciona por sí sola, pero **da mucho mejores resultados si la configuras con ayuda de un modelo de IA**. Lo difícil de escribir a empresas no es enviar los correos: es saber **qué sectores encajan con tu carrera** y **qué decirle a cada uno**. Ahí es donde un asistente de IA marca la diferencia.

**Nuestras recomendaciones** (cualquiera de las dos funciona muy bien):

- **[Antigravity IDE](https://antigravity.google/)** con **Gemini 4 Hydrogen** (o el modelo Gemini más reciente que tengas disponible).
- **[Claude Code](https://claude.com/claude-code)** con **cualquier modelo de Claude** (Opus, Sonnet o Haiku). Funciona en tu terminal, en VS Code o en la app de escritorio de Claude.

Abre la carpeta de Jobberson en la herramienta que elijas. Cualquier asistente de IA para programación capaz puede hacer lo mismo, pero estas son las que recomendamos.

### Qué puede hacer el asistente por ti

1. **Analizar tu CV.** Dale tu currículum y detecta tus fortalezas, tus logros medibles y el tipo de empresas que los valorarían.
2. **Elegir los sectores que encajan con tu carrera.** Jobberson tiene 6 sectores (marketing, diseño, arquitectura, ingeniería, ventas y retail). El asistente te dice cuáles son coherentes con tu perfil y qué le importa a cada uno.
3. **Completar tu perfil.** Rellena `profile/profile.json`: cargo en español e inglés, firma y nombres de tus CV.
4. **Escribir tus plantillas.** Reemplaza cada `[COMPLETA: …]` de `profile/templates.js` con tu experiencia real, adaptada a cada sector y en los dos idiomas.
5. **Armar tu lista de contactos.** Con el brief de [`docs/CONTACTOS.md`](docs/CONTACTOS.md), busca empresas con emails **publicados por ellas mismas** y crea `data/leads.research.json`.
6. **Redactar correos a medida.** Escribe un correo específico para cada empresa en `data/custom-emails.js`, que revisas y cargas desde **Borradores → Cargar correos a medida**.

### Cómo empezar

1. Instala Antigravity IDE o Claude Code y abre en él la carpeta de Jobberson.
2. Copia tu CV en PDF dentro de la carpeta `profile/`.
3. Pídele al asistente, por ejemplo:

   > *"Lee mi CV en profile/cv-es.pdf y el README. Dime cuáles de los 6 sectores de Jobberson encajan mejor con mi carrera y por qué. Después completa profile/profile.json y reemplaza cada [COMPLETA: …] de profile/templates.js con mis logros reales, adaptados a cada sector, en español y en inglés."*

   Y más adelante:

   > *"Siguiendo el brief de docs/CONTACTOS.md, busca 30 empresas en [tus países] que encajen con mi perfil y crea data/leads.research.json. Usa solo emails que las propias empresas publiquen."*

4. **Lee todo lo que escriba antes de enviar nada.** Eres tú quien firma cada correo: asegúrate de que cada logro y cada dato sobre una empresa sea cierto.

> 🔒 **Privacidad:** cuando compartes tu CV con un asistente de IA, su contenido se envía al proveedor de ese modelo. Comparte solo lo que te parezca bien. **Nunca le des al asistente tu archivo `.env` ni tu contraseña de aplicación de Gmail**: no los necesita, y Jobberson se encarga de enviar los correos por su cuenta.

---

## Instalación (Windows)

1. **Instala Node.js** (versión LTS): https://nodejs.org
2. **Descomprime** `Jobberson.zip` en una carpeta, por ejemplo `C:\Jobberson`.
3. **Haz doble clic en `INICIAR.bat`.** La primera vez instala lo necesario, crea `.env` y `profile/`, y los abre para que los completes.
4. Completa los pasos de abajo y **vuelve a abrir `INICIAR.bat`**. Se abre el dashboard en http://localhost:3001

En Mac o Linux: `npm install`, copia `profile.example` como `profile` y `.env.example` como `.env`, y luego ejecuta `npm start`.

### Paso 1: Contraseña de aplicación de Gmail (3 minutos)

La app envía correos y lee respuestas con una **contraseña de aplicación**. Tu contraseña normal de Gmail nunca se usa ni se guarda.

1. Activa la verificación en 2 pasos: https://myaccount.google.com/signinoptions/twosv
2. Crea la contraseña: https://myaccount.google.com/apppasswords (nombre: `Jobberson`).
3. En `.env`, completa `GMAIL_USER` con tu Gmail y pega el código de 16 letras en `GMAIL_APP_PASSWORD`.

No compartas ese código con nadie, ni lo pegues en un chat. Para revocarlo, bórralo en el mismo enlace.

### Paso 2: Tu perfil (`profile/profile.json`)

Completa tu nombre, tu cargo en español y en inglés, tu teléfono, tu ciudad, tu portfolio y tu LinkedIn.
Copia tus CV en PDF dentro de `profile/` y pon sus nombres en `cv.es` y `cv.en`, por ejemplo `"cv-es.pdf"`.
Si solo tienes un CV, usa el mismo archivo en los dos.

Con eso se arma sola la firma de todos los correos.

### Paso 3: Tus plantillas (`profile/templates.js`)

Son 12 plantillas: 6 sectores (marketing, diseño, arquitectura, ingeniería, ventas y retail) en español y en inglés.
Reemplaza cada `[COMPLETA: …]` con tu experiencia real: 2 o 3 logros con números, adaptados a lo que le sirve a cada sector.
**La app no deja aprobar ni enviar un correo mientras quede algún `[COMPLETA: …]`.**

> 💡 Este es el paso donde más ayuda un [asistente de IA](#recomendado-úsala-con-un-asistente-de-ia): puede leer tu CV y escribir estas plantillas por ti, adaptadas a cada sector.

---

## Idioma, tutorial y móvil

- **Idioma:** la app aparece en español o en inglés según el idioma de tu sistema operativo. Puedes cambiarlo con el selector **ES / EN** de la cabecera o del pie de página, y se recuerda tu elección.
- **Tutorial:** la primera vez se abre un tutorial paso a paso que muestra qué tienes configurado y qué falta. Para volver a verlo, usa el botón **?** de la esquina o "Tutorial" en el pie de página.
- **Usar en el móvil:** con la app abierta en tu computadora, ve al pie de página → **Usar en el móvil** y escanea el código QR con tu teléfono, conectado a la misma red Wi-Fi.
  - El acceso está protegido con un **PIN**, que se guarda en `data/access.json`. Solo funciona dentro de tu red local, nunca desde internet.
  - Si no carga, permite Node.js en el firewall de Windows (redes privadas).
  - En el teléfono, usa "Agregar a pantalla de inicio" para abrirla como una app.
  - Para cambiar el PIN, borra `data/access.json` y reinicia, o define `ACCESS_PIN` en `.env`.

## Uso diario

> <http://localhost:3001> es la **portada** (con el trailer). El dashboard está en <http://localhost:3001/app>: usa el botón **Ve a la App** o guárdalo en favoritos.

1. **Contactos:** agrega contactos a mano o importa una lista (`data/leads.research.json`, ver `docs/CONTACTOS.md`). Usa solo emails publicados por la propia empresa.
2. **Generar borradores:** selecciona contactos para crear los correos con su plantilla. También puedes **cargar correos a medida** (`data/custom-emails*.js`).
3. **Borradores:** reescribe la línea `[PERSONALIZA: …]` con algo concreto de cada empresa. Después, **Aprobar** y **Enviar**, o **Enviar aprobados** para ponerlos en cola.
4. **Respuestas → Sincronizar Gmail:** detecta las respuestas, incluidas las de otras personas del mismo dominio. Las respuestas automáticas se marcan aparte.
5. **Auditoría:** registra a mano las respuestas que llegan desde otro correo, y guarda el historial de todo.

Las empresas sin email se postulan por formulario: abre el borrador y usa **Abrir formulario** y **Copiar texto**.

## Protecciones incluidas
- Nada se envía sin tu clic.
- Hay límite diario y espera entre envíos, para que Gmail no marque tu cuenta como spam.
- Nunca se envía dos veces a la misma dirección.
- Quien responde "no" pasa a **No contactar**.
- No se puede enviar nada que tenga marcadores sin completar.

## Si Gmail da "self-signed certificate in certificate chain"

Un antivirus está interceptando tu correo (por ejemplo, el **Mail Shield de AVG o Avast**). Desactiva su análisis de correo/SSL o añade una excepción para Node.js. Jobberson nunca desactiva la verificación de certificados, para proteger tu contraseña.

## Buenas prácticas
- Empieza con 20–25 correos por día y sube de a poco.
- Escribe de martes a jueves, por la mañana en la hora del destinatario.
- Haz un solo seguimiento a los 5–7 días, y después detente.
- Un correo personalizado de verdad vale más que diez genéricos.

## Para desarrolladores
- `npm run dev`: dashboard en http://localhost:5173 con recarga automática (API en 3001).
- `npm start`: compila y sirve todo en http://localhost:3001
- `npm run package`: crea `release/Jobberson.zip` para compartir, sin datos personales.
