import { PlaylistSong } from "./PlaylistSong";

export interface Playlist {
  id: number;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
  songs: PlaylistSong[];
}