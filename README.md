# Jobberson

**Land your next project with personalized emails, sent from your own Gmail.**

> 🇪🇸 **Versión en español:** [README.es.md](README.es.md)

Jobberson is a small app that runs **on your own computer** and helps you reach out to companies in an organized, respectful way:

1. **Find:** keep a list of companies you want to work with, organized by sector and language.
2. **Personalize:** write a tailored email for each one, using templates built from your own experience.
3. **Send:** email them from your Gmail, with your résumé attached, at a safe pace.
4. **Reply:** see every answer in one place and know who to follow up with.

It works in **English and Spanish**, on **desktop and mobile**, and it includes a step-by-step tutorial the first time you open it.

---

## Contents

- [Before you start: privacy](#before-you-start-privacy)
- [Recommended: use it with an AI assistant](#recommended-use-it-with-an-ai-assistant)
- [What you need](#what-you-need)
- [Installation](#installation)
- [Setup, step by step](#setup-step-by-step)
  - [Step 1: Connect your Gmail](#step-1-connect-your-gmail-about-3-minutes)
  - [Step 2: Fill in your profile and add your résumés](#step-2-fill-in-your-profile-and-add-your-résumés)
  - [Step 3: Write your email templates](#step-3-write-your-email-templates)
  - [Step 4: Open Jobberson](#step-4-open-jobberson)
- [How to use it, day to day](#how-to-use-it-day-to-day)
- [Using it on your phone](#using-it-on-your-phone)
- [Language and tutorial](#language-and-tutorial)
- [Built-in safety features](#built-in-safety-features)
- [Good practices for cold outreach](#good-practices-for-cold-outreach)
- [Troubleshooting](#troubleshooting)
- [FAQ](#faq)
- [For developers](#for-developers)
- [Credits](#credits)

---

## Before you start: privacy

Everything stays **on your computer**. Jobberson has no account, no cloud and no server of ours: your contacts, emails, replies and password are never uploaded anywhere.

Three things in the folder are **personal**. Don't share them with anyone:

| File or folder | What it holds |
|---|---|
| `.env` | Your Gmail address and your Gmail *app password* |
| `profile/` | Your name, signature, résumé PDFs and email templates |
| `data/` | Your contacts, emails, replies, activity log and your phone access PIN |

Everything else is the app itself, and it's safe to share.

---

## Recommended: use it with an AI assistant

Jobberson works on its own, but it gets **much better results when you set it up with the help of an AI model**. The hardest part of cold outreach isn't sending emails: it's knowing **which sectors fit your career** and **what to say to each one**. That's exactly where an AI assistant shines.

**Our recommendations** (either one works great):

- **[Antigravity IDE](https://antigravity.google/)** with **Gemini 4 Hydrogen** (or the most recent Gemini model available to you).
- **[Claude Code](https://claude.com/claude-code)** with **any Claude model** (Opus, Sonnet or Haiku). It runs in your terminal, in VS Code or in the Claude desktop app.

Open the Jobberson folder in the tool of your choice. Any capable AI coding assistant can do the same job, but these are the ones we recommend.

### What the assistant can do for you

1. **Analyze your résumé.** Give it your CV/résumé and it identifies your strengths, your measurable achievements and the kind of companies that would value them.
2. **Pick the sectors that fit your career.** Jobberson has 6 sectors (marketing, design, architecture, engineering, sales and retail). The assistant tells you which ones are cohesive with your profile and what each one cares about.
3. **Fill in your profile.** It completes `profile/profile.json` (titles in English and Spanish, signature, résumé file names).
4. **Write your templates.** It replaces every `[COMPLETA: …]` in `profile/templates.js` with your real experience, adapted to each sector and in both languages.
5. **Build your contact list.** With the research brief in [`docs/CONTACTS.md`](docs/CONTACTS.md), it finds companies with **publicly published** emails and creates `data/leads.research.json`.
6. **Write tailored emails.** It drafts a specific email for each company in `data/custom-emails.js`, which you review and load from **Drafts → Load tailored emails**.

### How to start

1. Install Antigravity IDE or Claude Code and open the Jobberson folder in it.
2. Copy your résumé PDF into the `profile/` folder.
3. Ask the assistant, for example:

   > *"Read my résumé in profile/cv-en.pdf and the README. Tell me which of Jobberson's 6 sectors fit my career best and why. Then fill in profile/profile.json and replace every [COMPLETA: …] in profile/templates.js with my real achievements, adapted to each sector, in English and Spanish."*

   And later:

   > *"Following the brief in docs/CONTACTS.md, find 30 companies in [your countries] that fit my profile and create data/leads.research.json. Only use emails the companies publish themselves."*

4. **Read everything it writes before you send anything.** You're the one who signs each email: make sure every achievement and every detail about a company is true.

> 🔒 **Privacy:** when you share your résumé with an AI assistant, its content is sent to that model's provider. Share only what you're comfortable with. **Never give the assistant your `.env` file or your Gmail app password**: it doesn't need them, and Jobberson handles sending on its own.

---

## What you need

- A computer with **Windows 10/11**, **macOS** or **Linux**.
- **Node.js** (free). Install the **LTS** version from <https://nodejs.org>.
- A **Gmail** account (a regular @gmail.com or a Google Workspace address).
- Your **résumé as a PDF**. Ideally one in English and one in Spanish, but one is enough.

You don't need to know how to code.

---

## Installation

### Windows (easiest)

1. Install **Node.js LTS** from <https://nodejs.org>. Accept the defaults.
2. **Unzip** `Jobberson.zip` into a folder you'll keep, for example `C:\Jobberson`.
3. **Double-click `INICIAR.bat`** ("iniciar" means "start" in Spanish).
   - The first time, it installs what Jobberson needs. This takes about a minute and requires an internet connection.
   - It then creates your personal files (`.env` and `profile/`) and opens them so you can fill them in.
4. Follow the [setup steps](#setup-step-by-step) below, then **double-click `INICIAR.bat` again**. Your browser opens Jobberson at <http://localhost:3001>.

> If Windows shows a blue *"Windows protected your PC"* screen, click **More info → Run anyway**. It's a plain text script: you can open `INICIAR.bat` with Notepad to read exactly what it does.

### macOS and Linux

Open a terminal in the unzipped folder and run:

```bash
npm install                      # installs what Jobberson needs (once)
cp -r profile.example profile    # creates your personal profile
cp .env.example .env             # creates your settings file
```

Fill them in by following the [setup steps](#setup-step-by-step), then start the app:

```bash
npm start
```

Then open <http://localhost:3001> in your browser.

> <http://localhost:3001> is the **landing page** (with the trailer). The dashboard lives at <http://localhost:3001/app>: use the **Go to App** button, or bookmark it. To stop the app, press `Ctrl + C` in the terminal.

---

## Setup, step by step

### Step 1: Connect your Gmail (about 3 minutes)

Jobberson sends emails and reads replies through an **app password**. That's a special 16-letter code that Google gives you for a single app. **Your normal Gmail password is never used or stored.**

1. Turn on **2-Step Verification** for your Google account: <https://myaccount.google.com/signinoptions/twosv>
   (Google only offers app passwords once this is on.)
2. Create an app password: <https://myaccount.google.com/apppasswords>
   - Name it `Jobberson` and click **Create**.
   - Google shows a 16-letter code. **Copy it** (spaces don't matter).
3. Open the `.env` file with any text editor (Notepad on Windows, TextEdit on Mac) and fill it in:

   ```ini
   GMAIL_USER=your.name@gmail.com
   GMAIL_APP_PASSWORD=abcdefghijklmnop
   ```

4. Save the file.

> 🔒 Treat that code like a password: don't paste it in chats or share it. If you ever want to cut off Jobberson's access, delete the app password at the same link, and that's it.

The other lines in `.env` are optional:

| Setting | Default | Meaning |
|---|---|---|
| `DAILY_LIMIT` | `25` | Maximum emails Jobberson will send per day. |
| `SEND_DELAY_SECONDS` | `90` | Pause between emails when sending a batch. |
| `PORT` | `3001` | The address the app runs on (`http://localhost:3001`). |
| `ACCESS_PIN` | *(automatic)* | Fixed PIN for phone access. If empty, one is generated for you. |

### Step 2: Fill in your profile and add your résumés

Open `profile/profile.json` with a text editor. This builds the **signature at the bottom of every email**:

```json
{
  "name": "Alex Rivera",
  "shortName": "Alex",
  "title": {
    "es": "Diseñadora UX/UI Senior",
    "en": "Senior UX/UI Designer"
  },
  "email": "alex.rivera@gmail.com",
  "phone": "+1 555 123 4567",
  "city": "Lisbon, Portugal",
  "portfolio": "https://alexrivera.design",
  "linkedin": "https://www.linkedin.com/in/alexrivera/",
  "cv": {
    "es": "cv-es.pdf",
    "en": "cv-en.pdf"
  }
}
```

- `title` has two versions because each email goes out in the company's language (Spanish `es` or English `en`).
- **Copy your résumé PDFs into the `profile` folder** and put their file names in `cv.es` and `cv.en`. The right one is attached automatically depending on each company's language.
  **Only have one résumé?** Use the same file name in both.
- Leave any field you don't want as `""` (empty) and it won't appear in the signature.

> Keep the quotes and commas exactly as they are: it's a JSON file and a missing comma will stop the app from starting.

### Step 3: Write your email templates

Open `profile/templates.js` with a text editor. It contains **12 templates**: 6 sectors (marketing, design, architecture, engineering, sales and retail), each in Spanish and English. Every email starts from the template matching the company's sector and language.

Inside you'll find gaps marked **`[COMPLETA: …]`** ("COMPLETA" means "fill in"). Replace each one with your real experience:

```text
• [COMPLETA: service or achievement 1 relevant to this sector, ideally with a number]
```

becomes, for example:

```text
• Redesigned the checkout of a national retailer and raised conversion by 18%.
```

> 💡 This is the step where an [AI assistant](#recommended-use-it-with-an-ai-assistant) helps the most: it can read your résumé and write these templates for you, adapted to each sector.

Tips:
- Write **2–3 achievements with numbers** that matter to that sector, not your whole résumé.
- Keep each email between 120 and 180 words, with **one clear question** at the end.
- If a sector doesn't apply to your career, copy another sector's text into it.
- Don't touch the variables in double braces. They are filled in automatically:

| Variable | Becomes |
|---|---|
| `{{saludo}}` | The greeting: "Hi Ana," or "Hello Acme team," |
| `{{company}}` | The company's name |
| `{{hook}}` | A personal line you'll write for each company (see below) |
| `{{nombre}}` | Your short name |
| `{{portfolio}}` | Your portfolio link |
| `{{firma}}` | Your full signature |

> ✋ **Jobberson won't let you approve or send an email while any `[COMPLETA: …]` is left in it.** That way a half-written template can never reach a company.

### Step 4: Open Jobberson

Double-click `INICIAR.bat` (Windows) or run `npm start` (Mac/Linux), and go to <http://localhost:3001>.

A **tutorial** opens the first time. It shows what's already set up (✓ Done) and what's still missing (⚠ Pending), based on your actual files. Keep the app open in that window while you use it.

---

## How to use it, day to day

The app has six sections, on the top bar (desktop) or the bottom bar (phone):

### 1. Overview
Your numbers at a glance: contacts, drafts, sent, replies, reply rate and a funnel by sector.

### 2. Contacts: build your list
- **+ Contact** adds a company by hand. You'll fill in its sector, the language its website uses, the email and **the page where that email is published**.
- **Import research** loads a list from `data/leads.research.json`, if you have one. [`docs/CONTACTS.md`](docs/CONTACTS.md) explains how to build that file, including a ready-made brief for AI assistants.
- **Only use emails that the company itself publishes** (contact, careers or press pages). Don't guess addresses or buy lists.
- Companies **without a public email** can be saved too. Their entry shows a link to their contact form.

### 3. Drafts: one personalized email per company
- Tick the companies you want and press **Generate drafts**. Each one gets an email from its sector and language template.
- Each draft starts with a line marked **`[PERSONALIZA: …]`** ("PERSONALIZA" means "personalize"). **Rewrite it** with something specific about that company: a project you liked, something they do well. It may also show a hint you saved when you added the company. **This single line is what makes people answer.** The email can't be sent while the marker is there.
- Already have emails written for specific companies? Put them in `data/custom-emails.js` and press **Load tailored emails**. The file format is in [`docs/CONTACTS.md`](docs/CONTACTS.md).
- For companies without email, open the draft and use **Open form** and **Copy text** to paste it into their website form.

### 4. Approve and send
- **Approve** marks an email as ready. **Send now** sends that single email immediately.
- **Send approved** puts all approved emails in a **queue**. Jobberson sends them one by one, with a pause between each, and never more than your daily limit. Emails over the limit wait until the next day.
- Sent emails appear in **your Gmail "Sent" folder** too, exactly as if you had written them there.

### 5. Sent: know when to follow up
Every sent email shows how many days ago it went out. After 5 days without a reply it's marked **Follow up**.

### 6. Replies: everything in one place
- **Sync Gmail** looks in your inbox for answers. It also catches replies from **other people at the same company**: you write to `hello@acme.com` and `maria@acme.com` answers.
- **Automatic replies** ("we received your message…") are labeled separately and don't count toward your reply rate.
- Anyone who answers just **"no"** is moved to **Do not contact**, and Jobberson will never email them again.

### Audit
- **Log a reply from another address:** use it when someone answers from a completely different email (another domain, a personal Gmail…). Jobberson remembers that address for future syncs.
- **Activity log:** a record of everything that happened: imports, sends, replies and errors.

---

## Using it on your phone

You can use Jobberson from your phone while it runs on your computer, as long as **both are on the same Wi-Fi network**.

1. On your computer, open Jobberson and click **Use on your phone** in the footer.
2. **Scan the QR code** with your phone's camera. It includes your PIN, so you're in right away.
   (Or type the address shown, e.g. `http://192.168.1.20:3001`, and enter the 6-digit **PIN**.)
3. Optional: in your phone's browser, choose **"Add to Home Screen"** to open Jobberson like an app.

How it's protected:
- Without the PIN, nobody can open it, even on your Wi-Fi.
- It **only works inside your local network**. It's never reachable from the internet.
- After 10 wrong PINs, that device is blocked for 15 minutes.
- To change the PIN, delete `data/access.json` and restart Jobberson, or set your own `ACCESS_PIN` in `.env`.

> If the phone can't load the page, Windows' firewall is probably blocking it. When Windows asks, **allow Node.js on private networks**. Your computer must stay on with Jobberson open.

---

## Language and tutorial

- Jobberson appears **in your operating system's language**: Spanish if your system is in Spanish, English otherwise. Switch anytime with the **ES / EN** toggle in the header or footer. Your choice is remembered.
- The **tutorial** opens automatically the first time. Reopen it with the **?** button in the corner or **Tutorial** in the footer.
- The interface language doesn't change your emails: **each email is always written in the company's language**, using the matching template.

---

## Built-in safety features

- **Nothing is sent without your click.**
- **Daily limit and pauses between emails**, so Gmail doesn't flag your account as spam.
- **Never the same address twice:** Jobberson refuses to email an address it already wrote to.
- **"Do not contact" is permanent:** people who reply "no" are never emailed again.
- **Every email includes a polite opt-out line:** "if this isn't relevant, just reply 'no'".
- **Unfinished emails are blocked:** nothing with `[COMPLETA: …]` or `[PERSONALIZA: …]` can be approved or sent.
- **Your data never leaves your computer,** and phone access requires a PIN.

---

## Good practices for cold outreach

- **Start slow:** 20–25 emails a day the first week, then increase gradually. Sudden volume is the #1 reason Gmail marks senders as spam.
- **Quality over quantity:** one truly personalized email beats ten generic ones.
- **Timing:** Tuesday to Thursday, in the morning of the *recipient's* time zone.
- **Follow up once,** after 5–7 days, briefly. Then stop.
- **Be honest:** only mention things that are true about you and about them.
- **Respect "no":** Jobberson already does this for you.

---

## Troubleshooting

| Problem | Solution |
|---|---|
| **"self-signed certificate in certificate chain"** or **"Secure connection to Gmail blocked"** | An antivirus is intercepting your email (e.g. **AVG/Avast Mail Shield**). Turn off its email/SSL scanning or add an exception for Node.js. Jobberson never disables certificate checks, to keep your password safe. |
| The header says **"Gmail not set up"** | Check `GMAIL_USER` and `GMAIL_APP_PASSWORD` in `.env`, save, and restart Jobberson. |
| Sending fails with an **authentication error** | The app password is wrong or was deleted. Create a new one ([Step 1](#step-1-connect-your-gmail-about-3-minutes)). Make sure 2-Step Verification is on. |
| Yellow banner: **"You are using the example profile"** | You haven't created `profile/` yet. Copy `profile.example` and rename the copy to `profile`. |
| Banner: **"I can't find your résumé"** | The file names in `cv.es` / `cv.en` don't match the PDFs in `profile/`. Check spelling and capitals. |
| The app **doesn't start** after editing `profile.json` | Probably a missing comma or quote. Compare it with `profile.example/profile.json`. |
| **"Daily limit reached"** | That's the safety limit working. Queued emails continue the next day. You can raise `DAILY_LIMIT` in `.env` with care. |
| Can't **approve** a draft | It still has `[COMPLETA: …]` or `[PERSONALIZA: …]`. Replace it with real text. |
| A reply **didn't show up** | Press **Sync Gmail**. If it came from an unrelated address, log it in **Audit → Log a reply from another address**. |
| **Phone can't connect** | Same Wi-Fi on both devices, Jobberson open on the computer, and Node.js allowed in the firewall (private networks). |
| **Port 3001 is busy** | Change `PORT` in `.env` (for example `3005`) and open that address instead. |
| `INICIAR.bat` says **Node.js is missing** | Install Node.js LTS from <https://nodejs.org> and open `INICIAR.bat` again. |

---

## FAQ

**Is it free?** Yes. It runs on your computer and uses your own Gmail.

**Can Jobberson read all my email?** It only searches your inbox for replies from the companies you wrote to, and only when you press **Sync Gmail**. Nothing is sent anywhere else.

**Will companies know I used a tool?** The emails go out from your Gmail with your name and signature, written by you. They look like any other email you'd send.

**Can I use it with Outlook or another provider?** Not yet: Jobberson currently works with Gmail and Google Workspace accounts.

**Does it work on a Mac?** Yes, see [macOS and Linux](#macos-and-linux). The phone feature works there too.

**How do I update Jobberson?** Unzip the new version into a new folder, then copy your three personal items (`.env`, `profile/` and `data/`) into it.

**How do I uninstall it?** Delete the folder, and delete the app password at <https://myaccount.google.com/apppasswords>. Nothing else is left on your computer.

---

## For developers

| Command | What it does |
|---|---|
| `npm run dev` | Dashboard with live reload at <http://localhost:5173> (API on 3001), plus a build for the phone version. |
| `npm start` | Builds and serves everything at <http://localhost:3001>. |
| `npm run package` | Creates `release/Jobberson.zip` to share. It refuses to include personal data. |
| `npm run release:check` | Tells you whether the zip is up to date with the code. |

Stack: Node.js + Express (server, Gmail through SMTP/IMAP with nodemailer and imapflow), React + Vite (dashboard), and the SATORI UI design system. Data is stored in a JSON file (`data/db.json`).

---

## Credits

Created by **Yeberson Orta**
[𝕏 @MoMo3DWorks](https://x.com/MoMo3DWorks) · [Three.js portfolio](https://yebersonortaportfolio.vercel.app/)
