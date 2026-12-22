import { GameInfo } from '../types/gameInfo';

export const DEFAULT_GAME_INFO: GameInfo = {
  title: 'Shadow Crypts',
  version: '0.0.0-fallback',
};

const VERSION_PATTERN = /^\d+\.\d+\.\d+([-\w.]+)?$/;

export function parseGameInfo(rawText: string): GameInfo {
  const trimmed = rawText.trim();
  if (!trimmed) {
    throw new Error('Game info file is empty.');
  }

  const entries: Record<string, string> = {};
  for (const line of trimmed.split(/\r?\n/)) {
    const cleanLine = line.trim();
    if (!cleanLine || cleanLine.startsWith('#')) continue;

    const sepIndex = cleanLine.indexOf('=');
    if (sepIndex === -1) {
      throw new Error(`Invalid line format: "${cleanLine}"`);
    }

    const key = cleanLine.slice(0, sepIndex).trim().toLowerCase();
    const value = cleanLine.slice(sepIndex + 1).trim();
    entries[key] = value;
  }

  if (!entries.title) {
    throw new Error('Missing "title" field in game_info.txt.');
  }
  if (!entries.version || !VERSION_PATTERN.test(entries.version)) {
    throw new Error('Missing or invalid "version" field in game_info.txt.');
  }

  return { title: entries.title, version: entries.version };
}