# Challenge Arena

Une API REST pour gérer des participants et des défis. Les participants accumulent des points en validant des défis.

## Prérequis

- Node.js 18+

## Installation

```bash
npm install
```

## Lancement

```bash
npm run dev
```

Le serveur démarre sur `http://localhost:3000`.

---

## Routes

### Santé

#### `GET /health`

```bash
curl http://localhost:3000/health
```

```json
{ "status": "ok" }
```

---

### Participants

#### `POST /participants` — Créer un participant

```bash
curl -X POST http://localhost:3000/participants \
  -H "Content-Type: application/json" \
  -d '{ "name": "Alice" }'
```

```json
{
  "id": "a1b2c3d4-...",
  "name": "Alice",
  "points": 0
}
```

#### `GET /leaderboard` — Classement par points décroissants

```bash
curl http://localhost:3000/leaderboard
```

```json
[
  { "id": "a1b2c3d4-...", "name": "Alice", "points": 150 },
  { "id": "e5f6g7h8-...", "name": "Bob", "points": 50 }
]
```

---

### Défis

#### `POST /challenges` — Créer un défi

```bash
curl -X POST http://localhost:3000/challenges \
  -H "Content-Type: application/json" \
  -d '{ "title": "Fizzbuzz", "difficulty": "easy", "points": 50 }'
```

```json
{
  "id": "x9y8z7w6-...",
  "title": "Fizzbuzz",
  "difficulty": "easy",
  "points": 50
}
```

Valeurs acceptées pour `difficulty` : `"easy"`, `"medium"`, `"hard"`.

#### `POST /challenges/:id/validate` — Valider un défi pour un participant

```bash
curl -X POST http://localhost:3000/challenges/x9y8z7w6-.../validate \
  -H "Content-Type: application/json" \
  -d '{ "participantId": "a1b2c3d4-..." }'
```

Retourne le participant avec ses points mis à jour :

```json
{
  "id": "a1b2c3d4-...",
  "name": "Alice",
  "points": 50
}
```

---

## Erreurs

Toutes les erreurs suivent le format :

```json
{ "error": "message explicatif" }
```

| Code | Cas |
|------|-----|
| `400` | Champ manquant ou invalide |
| `404` | Défi ou participant introuvable |
| `409` | Défi déjà validé par ce participant |
| `500` | Erreur serveur inattendue |

### Exemples

**400 — Nom trop court**
```bash
curl -X POST http://localhost:3000/participants \
  -H "Content-Type: application/json" \
  -d '{ "name": "Al" }'
```
```json
{ "error": "Name must be at least 3 characters" }
```

**400 — Difficulté invalide**
```bash
curl -X POST http://localhost:3000/challenges \
  -H "Content-Type: application/json" \
  -d '{ "title": "Test", "difficulty": "extreme", "points": 10 }'
```
```json
{ "error": "Difficulty must be easy, medium or hard" }
```

**404 — Défi introuvable**
```bash
curl -X POST http://localhost:3000/challenges/inconnu/validate \
  -H "Content-Type: application/json" \
  -d '{ "participantId": "a1b2c3d4-..." }'
```
```json
{ "error": "Challenge not found" }
```

**409 — Défi déjà validé**
```json
{ "error": "Participant already validated this challenge" }
```
