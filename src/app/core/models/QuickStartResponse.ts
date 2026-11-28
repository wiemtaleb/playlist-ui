import { PlayerStatus } from "./PlayerStatus";
import { Playlist } from "./Playlist";

export interface QuickStartResponse {
  playlist: Playlist;
  player: PlayerStatus;
}