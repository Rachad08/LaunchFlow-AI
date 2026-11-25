# LaunchFlow AI

Plateforme SaaS qui aide les entrepreneurs, freelances et petites entreprises à gérer leur activité : clients, réservations, factures, analytics, notifications, génération de site et assistant IA (LaunchIA).

## Stack

- **Frontend** : React, Vite, Tailwind CSS (interface en français, anglais et espagnol)
- **Backend** : Node.js, Express, MySQL, JWT
- **IA** : Google Gemini

## Installation

```powershell
git clone https://github.com/Rachad08/LaunchFlow-AI.git
cd LaunchFlow-AI
cd backend
npm install
cd ../frontend
npm install
```

## Configuration

Copier `backend/.env.example` en `backend/.env` et renseigner :

```dotenv
GEMINI_API_KEY=
DB_PASSWORD=
JWT_SECRET=
```

Créer la base MySQL `launchflow` (utilisateur `root`, `localhost`) :

```powershell
cmd /c "mysql -u root -p < docs\schema.sql"
```

## Lancement

Backend (http://localhost:5000) :

```powershell
cd backend
npm start
```

Frontend :

```powershell
cd frontend
npm run dev
```
