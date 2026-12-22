import { useEffect } from 'react';
import * as ScreenOrientation from 'expo-screen-orientation';

export function useOrientationLock(
  lock: ScreenOrientation.OrientationLock = ScreenOrientation.OrientationLock.PORTRAIT_UP
) {
  useEffect(() => {
    ScreenOrientation.lockAsync(lock).catch((err) => {
      console.warn('Orientation lock skipped:', err);
    });
  }, [lock]);
}