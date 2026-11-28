import { PlaybackStatus } from "./PlaybackStatus";
import { PlayerTrack } from "./PlayerTrack";

export interface PlayerStatus {
  status: PlaybackStatus;
  playlistId: number | null;
  index: number;
  queueSize: number;
  current: PlayerTrack | null;
  queue: PlayerTrack[];
}