import { Component, inject, signal } from '@angular/core';
import { PlaylistSummary } from '../models/PlaylistSummary';
import { PlaylistService } from '../services/playlist';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { SongService } from '../services/song';
import { PlayerService } from '../services/player';
import { strategyLabel } from '../labels';

@Component({
  selector: 'app-playlist-list',
  imports: [FormsModule, RouterLink],
  standalone: true,
  templateUrl: './playlist-list.html',  
})
export class PlaylistList {
   private api = inject(PlaylistService);
  private songApi = inject(SongService);
  private player = inject(PlayerService);
  private router = inject(Router);

  readonly label = strategyLabel;

  playlists = signal<PlaylistSummary[]>([]);
  error = signal<string | null>(null);
  name = '';
  description = '';

  // Démarrage rapide
  showQuick = signal(false);
  busy = signal(false);
  genres = signal<string[]>([]);
  strategies = signal<string[]>([]);
  qs = { name: '', description: '', seedGenre: '', size: 8, shuffleStrategy: '' };

  ngOnInit() {
    this.load();
    this.songApi.list().subscribe(songs => {
      const distinct = [...new Set(songs.map(s => s.genre))].sort();
      this.genres.set(distinct);
      this.qs.seedGenre = distinct[0] ?? '';
    });
    this.api.strategies().subscribe(list => this.strategies.set(list));
  }

  load() {
    this.api.list().subscribe({
      next: p => { this.playlists.set(p); this.error.set(null); },
      error: () => this.error.set("Impossible de joindre l'API"),
    });
  }

  create() {
    const name = this.name.trim();
    if (!name) return;
    this.api.create({ name, description: this.description.trim() || null }).subscribe({
      next: () => { this.name = ''; this.description = ''; this.load(); },
      error: e => this.error.set(e.error?.detail ?? 'Erreur à la création'),
    });
  }

  remove(id: number) {
    if (!confirm('Supprimer cette playlist ?')) return;
    this.api.delete(id).subscribe({
      next: () => this.load(),
      error: e => this.error.set(e.error?.detail ?? 'Erreur à la suppression'),
    });
  }

  quickStart() {
    if (!this.qs.name.trim() || !this.qs.seedGenre) return;
    this.busy.set(true);
    this.api.quickStart({
      name: this.qs.name.trim(),
      description: this.qs.description.trim() || null,
      seedGenre: this.qs.seedGenre,
      size: this.qs.size,
      shuffleStrategy: this.qs.shuffleStrategy || null,
    }).subscribe({
      next: res => {
        this.busy.set(false);
        this.player.setStatus(res.player);                 // la barre de lecture s'affiche aussitôt
        this.router.navigate(['/playlists', res.playlist.id]);
      },
      error: e => {
        this.busy.set(false);
        this.error.set(e.error?.detail ?? 'Erreur du démarrage rapide');
      },
    });
  }
}