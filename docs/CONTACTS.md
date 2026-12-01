# Building your contact list and tailored emails

> 🇪🇸 Versión en español: [CONTACTOS.md](CONTACTOS.md)

Jobberson doesn't ship with contacts: everyone builds their own list for their own career. There are three ways to do it.

## 1. By hand
Go to **Contacts → + Contact**. Only use emails the company itself publishes on its website (contact, careers or press pages), and save the URL where you found each one.

## 2. With an AI assistant (for example, Claude Code)
Open this folder with the assistant, attach your résumé and give it the brief below. It will create `data/leads.research.json`, which you then load from **Contacts → Import research**.

Afterwards you can ask: *"Write a tailored email for each company in data/leads.research.json, based on my résumé and profile/templates.js, in the format described in docs/CONTACTS.md"*. It saves them to `data/custom-emails.js`, which you load from **Drafts → Load tailored emails**.

## 3. Importing your own JSON
If you already have a list (for example, exported from a spreadsheet), convert it to the format below.

---

## Research brief (copy it and fill in the brackets)

> **Candidate:** [name], [city, country]. Languages: [languages]. Available for [remote / on-site, freelance / full time].
> **Profile:** [title and years of experience]. Skills: [list]. Achievements: [2–4 achievements with numbers]. Portfolio: [URL].
> **Target sectors:** marketing, diseno (design), arquitectura (architecture), ingenieria (engineering), ventas (sales), retail. Use the ones that apply.
> **Markets:** [countries or regions, and their language].
>
> **Mandatory rules:**
> 1. Only use emails **published** on a public page: contact, careers, team, a job post or a press page. Record the exact URL where each email appears.
> 2. Don't guess emails from name patterns, don't use email-finder services, and don't scrape LinkedIn or any page that requires a login.
> 3. No personal emails of private individuals.
> 4. If a company is a good fit but publishes no email, include it with `"email": ""` and put its contact-form URL in `contactUrl`.
> 5. Check that each website is live today.
> 6. Write the `hook` from what you actually read on their site, not from general knowledge.
> 7. `language` is the language of their website or form (`es` or `en`), not of their country.
> 8. No duplicates. Skip companies already on the list.
> 9. Save the file every ~10 contacts so no progress is lost.

## Format of `data/leads.research.json`
```json
[
  {
    "company": "Acme Studio",
    "website": "https://acme.com",
    "sector": "diseno",
    "country": "Portugal",
    "language": "en",
    "contactName": "",
    "contactRole": "",
    "email": "hello@acme.com",
    "emailType": "role",
    "contactUrl": "https://acme.com/contact",
    "sourceUrl": "https://acme.com/contact",
    "hook": "One specific sentence about what the company does, in its language.",
    "fitReason": "Why you're a good fit."
  }
]
```

Sector values are written in Spanish: `marketing`, `diseno` (design), `arquitectura` (architecture), `ingenieria` (engineering), `ventas` (sales), `retail`.

## Format of `data/custom-emails.js` (tailored emails)
Emails are matched to contacts by the company's exact name (`company`). Your signature is added automatically.
```js
export default [
  {
    company: 'Acme Studio',
    subject: 'Email subject',
    body: `Hello Acme Studio team,

Body of the email, without the sign-off or signature.`,
  },
];
```
You can have several files: `custom-emails.js`, `custom-emails-2.js`, and so on.
