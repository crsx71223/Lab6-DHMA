export interface GameInfo {
  title: string;
  version: string;
}

export interface GameInfoResult {
  info: GameInfo;
  isLoading: boolean;
  error: string | null;
}