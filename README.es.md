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

## Buenas prácticas
- Empieza con 20–25 correos por día y sube de a poco.
- Escribe de martes a jueves, por la mañana en la hora del destinatario.
- Haz un solo seguimiento a los 5–7 días, y después detente.
- Un correo personalizado de verdad vale más que diez genéricos.

## Para desarrolladores
- `npm run dev`: dashboard en http://localhost:5173 con recarga automática (API en 3001).
- `npm start`: compila y sirve todo en http://localhost:3001
- `npm run package`: crea `release/Jobberson.zip` para compartir, sin datos personales.
