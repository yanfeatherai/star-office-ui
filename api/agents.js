import { readFileSync } from 'fs';
import { join } from 'path';

let cachedAgents = null;

function loadAgents() {
  if (cachedAgents) return cachedAgents;
  try {
    const dataPath = join(process.cwd(), 'data', 'agents.json');
    cachedAgents = JSON.parse(readFileSync(dataPath, 'utf-8'));
  } catch (e) {
    cachedAgents = [{
      agentId: 'yan',
      name: '晏',
      isMain: true,
      state: 'idle',
      detail: '待命中',
      area: 'breakroom',
      source: 'local',
      authStatus: 'approved'
    }];
  }
  return cachedAgents;
}

export default function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Cache-Control', 's-maxage=30, stale-while-revalidate=60');
  return res.json(loadAgents());
}
