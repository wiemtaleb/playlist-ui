import { Routes } from '@angular/router';
import { PlaylistList } from './core/components/playlist-list';
import { PlaylistDetail } from './core/components/playlist-detail';

export const routes: Routes = [
      { path: '', redirectTo: 'playlists', pathMatch: 'full' },
  { path: 'playlists', component: PlaylistList },
  { path: 'playlists/:id', component: PlaylistDetail },
];
