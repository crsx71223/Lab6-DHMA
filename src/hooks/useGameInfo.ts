import { useEffect, useState } from 'react';
import { Asset } from 'expo-asset';
import { File } from 'expo-file-system';
import { GameInfo, GameInfoResult } from '../types/gameInfo';
import { DEFAULT_GAME_INFO, parseGameInfo } from '../utils/parseGameInfo';

export function useGameInfo(assetModule: number | null): GameInfoResult {
  const [info, setInfo] = useState<GameInfo>(DEFAULT_GAME_INFO);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    (async () => {
      try {
        if (assetModule == null) {
          throw new Error('Game info file reference is missing.');
        }

        const asset = Asset.fromModule(assetModule);
        await asset.downloadAsync();

        let rawText: string;
        if (asset.localUri) {
          const file = new File(asset.localUri);
          if (!file.exists) {
            throw new Error('Game info file could not be found on disk.');
          }
          rawText = await file.text();
        } else if (asset.uri) {
          const res = await fetch(asset.uri);
          if (!res.ok) throw new Error(`HTTP ${res.status} reading game info.`);
          rawText = await res.text();
        } else {
          throw new Error('Unable to resolve game info file URI.');
        }

        const parsed = parseGameInfo(rawText);
        if (active) {
          setInfo(parsed);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setInfo(DEFAULT_GAME_INFO);
          setError(err instanceof Error ? err.message : 'Failed to load game info.');
        }
      } finally {
        if (active) setIsLoading(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [assetModule]);

  return { info, isLoading, error };
}