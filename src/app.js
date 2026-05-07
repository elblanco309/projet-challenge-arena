import express from 'express';
import participantsRouter from './routes/participants.routes.js';
import challengesRouter from './routes/challenges.routes.js';
import { errorMiddleware } from './middlewares/error.middleware.js';

const app = express();

app.use(express.json());

app.use('/', participantsRouter);
app.use('/', challengesRouter);

app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Challenge Arena</title>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    body { background: #0f1117; color: #e2e8f0; font-family: 'Segoe UI', system-ui, sans-serif; padding: 3rem 2rem; min-height: 100vh; }
    h1 { font-size: 2rem; font-weight: 700; color: #a78bfa; margin-bottom: 0.5rem; letter-spacing: -0.5px; }
    .subtitle { color: #64748b; font-size: 0.95rem; margin-bottom: 3rem; }
    h2 { font-size: 0.75rem; font-weight: 600; text-transform: uppercase; letter-spacing: 1.5px; color: #475569; margin-bottom: 1rem; }
    .routes { display: flex; flex-direction: column; gap: 0.5rem; max-width: 560px; }
    .route { display: flex; align-items: center; gap: 1rem; background: #1e2130; border: 1px solid #2d3248; border-radius: 8px; padding: 0.75rem 1rem; text-decoration: none; color: inherit; transition: border-color 0.15s; }
    .route:hover { border-color: #a78bfa; }
    .method { font-size: 0.7rem; font-weight: 700; letter-spacing: 1px; padding: 0.2rem 0.5rem; border-radius: 4px; min-width: 46px; text-align: center; }
    .get  { background: #0d3d26; color: #4ade80; }
    .post { background: #1e3a5f; color: #60a5fa; }
    .path { font-family: 'Cascadia Code', 'Fira Code', monospace; font-size: 0.9rem; color: #e2e8f0; }
    .desc { margin-left: auto; font-size: 0.8rem; color: #64748b; }
    a.route .path { color: #a78bfa; text-decoration: underline; text-underline-offset: 3px; }
  </style>
</head>
<body>
  <h1>Challenge Arena</h1>
  <p class="subtitle">API REST — gestion de participants et de défis</p>
  <h2>Routes disponibles</h2>
  <div class="routes">
    <a class="route" href="/health">
      <span class="method get">GET</span>
      <span class="path">/health</span>
      <span class="desc">Statut du serveur</span>
    </a>
    <a class="route" href="/leaderboard">
      <span class="method get">GET</span>
      <span class="path">/leaderboard</span>
      <span class="desc">Classement des participants</span>
    </a>
    <div class="route">
      <span class="method post">POST</span>
      <span class="path">/participants</span>
      <span class="desc">Créer un participant</span>
    </div>
    <div class="route">
      <span class="method post">POST</span>
      <span class="path">/challenges</span>
      <span class="desc">Créer un défi</span>
    </div>
    <div class="route">
      <span class="method post">POST</span>
      <span class="path">/challenges/:id/validate</span>
      <span class="desc">Valider un défi</span>
    </div>
  </div>
</body>
</html>`);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use(errorMiddleware);

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
