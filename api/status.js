import { readFileSync } from 'fs';
import { join } from 'path';

let cachedState = null;

function loadState() {
  if (cachedState) return cachedState;
  try {
    const dataPath = join(process.cwd(), 'data', 'state.json');
    cachedState = JSON.parse(readFileSync(dataPath, 'utf-8'));
  } catch (e) {
    cachedState = {
      state: 'idle',
      detail: '待命中',
      energy: 0.5,
      arousal: 0.3,
      feeling: '',
      tendencies: []
    };
  }
  return cachedState;
}

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60');
  return res.json(loadState());
}
