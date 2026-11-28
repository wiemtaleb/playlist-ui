export interface QuickStartRequest {
  name: string;
  description: string | null;
  seedGenre: string;
  size: number | null;
  shuffleStrategy: string | null;
}
