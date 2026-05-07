import { Router } from 'express';
import { createChallenge, validateChallenge } from '../services/challenges.service.js';

const router = Router();

router.post('/challenges', async (req, res, next) => {
  try {
    const { title, difficulty, points } = req.body;
    const challenge = await createChallenge(title, difficulty, points);
    res.status(201).json(challenge);
  } catch (err) {
    next(err);
  }
});

router.post('/challenges/:id/validate', async (req, res, next) => {
  try {
    const { participantId } = req.body;
    if (!participantId) {
      const err = new Error('participantId is required');
      err.status = 400;
      throw err;
    }
    const participant = await validateChallenge(req.params.id, participantId);
    res.json(participant);
  } catch (err) {
    next(err);
  }
});

export default router;
