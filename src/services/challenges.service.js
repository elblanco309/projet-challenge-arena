import { loadJson, saveJson } from '../json-store.js';

const CHALLENGES_PATH = 'data/challenges.json';
const PARTICIPANTS_PATH = 'data/participants.json';
const VALIDATIONS_PATH = 'data/validations.json';

const DIFFICULTIES = ['easy', 'medium', 'hard'];

export async function getAllChallenges() {
  return loadJson(CHALLENGES_PATH);
}

export async function createChallenge(title, difficulty, points) {
  if (!title) {
    const err = new Error('Title is required');
    err.status = 400;
    throw err;
  }
  if (!DIFFICULTIES.includes(difficulty)) {
    const err = new Error('Difficulty must be easy, medium or hard');
    err.status = 400;
    throw err;
  }
  if (typeof points !== 'number' || points <= 0) {
    const err = new Error('Points must be a positive number');
    err.status = 400;
    throw err;
  }

  const challenges = await loadJson(CHALLENGES_PATH);
  const challenge = { id: crypto.randomUUID(), title, difficulty, points };
  challenges.push(challenge);
  await saveJson(CHALLENGES_PATH, challenges);
  return challenge;
}

export async function validateChallenge(challengeId, participantId) {
  const [challenges, participants, validations] = await Promise.all([
    loadJson(CHALLENGES_PATH),
    loadJson(PARTICIPANTS_PATH),
    loadJson(VALIDATIONS_PATH),
  ]);

  const challenge = challenges.find((c) => c.id === challengeId);
  if (!challenge) {
    const err = new Error('Challenge not found');
    err.status = 404;
    throw err;
  }

  const participantIndex = participants.findIndex((p) => p.id === participantId);
  if (participantIndex === -1) {
    const err = new Error('Participant not found');
    err.status = 404;
    throw err;
  }

  const alreadyValidated = validations.some(
    (v) => v.challengeId === challengeId && v.participantId === participantId
  );
  if (alreadyValidated) {
    const err = new Error('Participant already validated this challenge');
    err.status = 409;
    throw err;
  }

  participants[participantIndex].points += challenge.points;
  validations.push({ challengeId, participantId });

  await Promise.all([
    saveJson(PARTICIPANTS_PATH, participants),
    saveJson(VALIDATIONS_PATH, validations),
  ]);

  return participants[participantIndex];
}
