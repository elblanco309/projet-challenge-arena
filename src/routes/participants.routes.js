import { Router } from 'express';
import { createParticipant, getAllParticipants } from '../services/participants.service.js';

const router = Router();

// try/catch si une erreur arrive le code ne crashe pas, il l'envoie à next(err)
router.post('/participants', async (req, res, next) => {
  try {
    const participant = await createParticipant(req.body.name);
    // 201 = sert à montrer que la requête a réussi et qu'une chose a été créée
    res.status(201).json(participant);
  } catch (err) {
    // next(err) traite les erreurs à la fin au lieu de les traiter dès qu'elles arrivent
    next(err);
  }
});

// try/catch si une erreur arrive le code ne crashe pas, il l'envoie à next(err)
router.get('/leaderboard', async (req, res, next) => {
  try {
    const participants = await getAllParticipants();
    // pour faire un tri dans l'ordre décroissant
    res.json(participants.sort((a, b) => b.points - a.points));
  } catch (err) {
    // next(err) traite les erreurs à la fin au lieu de les traiter dès qu'elles arrivent
    next(err);
  }
});

export default router;