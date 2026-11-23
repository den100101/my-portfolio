# Denmark Badeo - Portfolio

React (Vite) frontend and a small Flask API that emails you when someone uses the "Hire me" form.

```
portfolio/
├── README.md
├── render.yaml                  Render blueprint (API + static site)
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js           dev proxy: /api -> http://localhost:5000
│   ├── .env.example             VITE_API_URL
│   └── src/
│       ├── main.jsx
│       ├── App.jsx
│       ├── api/contact.js       calls POST /api/contact
│       ├── assets/              photo, project screenshots, certificates
│       ├── components/          Header, Hero, TechMarquee, Projects, Certificates, Contact, ...
│       ├── data/                profile.js, projects.js, tech.js, certificates.js
│       ├── hooks/               useTheme, useTypewriter, useSlideshow
│       └── styles/index.css
└── backend/
    ├── app.py                   Flask API: /api/health, /api/contact
    ├── requirements.txt
    └── .env.example
```

## Edit your content

Everything you would normally change lives in `frontend/src/data/`:
profile and links (`profile.js`), projects and screenshots (`projects.js`),
logos in the scrolling strip (`tech.js`), and certificates (`certificates.js`).
Put new images in `frontend/src/assets/`.

## Run locally

Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows (macOS/Linux: source .venv/bin/activate)
pip install -r requirements.txt
copy .env.example .env          # then fill in BREVO_API_KEY
python app.py                   # http://localhost:5000
```

Frontend (second terminal):

```bash
cd frontend
npm install
npm run dev                     # http://localhost:5173
```

## How the email works

The form sends JSON to the Flask API, and the API sends the email through Brevo's HTTPS API.
Render's free web services block SMTP ports (25, 465, 587), so Gmail/SMTP will not work there.
The message arrives in your inbox with the visitor's address as Reply-To, so you can just hit reply.

1. Create a free account at brevo.com.
2. Add and verify your sender address (the email in `MAIL_FROM`).
3. Create an API key (SMTP & API) and put it in `BREVO_API_KEY`.

Never put the API key in the frontend or commit `.env`.

## Deploy on Render

1. Push this folder to a GitHub repo.
2. In Render choose New > Blueprint and select the repo (it reads `render.yaml`), or create the two services by hand:
   - Web service: root `backend`, build `pip install -r requirements.txt`, start `gunicorn app:app`.
   - Static site: root `frontend`, build `npm install && npm run build`, publish directory `dist`.
3. Backend env vars: `BREVO_API_KEY`, `MAIL_TO`, `MAIL_FROM`, `FRONTEND_ORIGINS` (your static site URL, for example `https://portfolio-site.onrender.com`).
4. Frontend env var: `VITE_API_URL` set to your API URL (for example `https://portfolio-api.onrender.com`), then redeploy the static site.

The free API service sleeps when idle, so the first message after a quiet period can take up to a minute.
