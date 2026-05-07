import { loadJson, saveJson } from '../json-store.js';

const DB_PATH = 'data/participants.json';

export async function getAllParticipants() {
  return loadJson(DB_PATH);
}

export async function createParticipant(name) {
  if (!name || name.trim().length < 3) {
    const err = new Error('Name must be at least 3 characters');
    err.status = 400;
    throw err;
  }

  const participants = await loadJson(DB_PATH);
  const participant = { id: crypto.randomUUID(), name: name.trim(), points: 0 };
  participants.push(participant);
  await saveJson(DB_PATH, participants);
  return participant;
}
