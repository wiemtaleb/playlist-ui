import { Song } from "./Song";

export interface Recommendation {
  song: Song;
  score: number;
  reasons: string[];
}