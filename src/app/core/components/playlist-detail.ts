import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { PlaylistService } from '../services/playlist';
import { SongService } from '../services/song';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Playlist } from '../models/Playlist';
import { Song } from '../models/Song';
import { CdkDrag, CdkDragDrop, CdkDragHandle, CdkDropList, moveItemInArray } from '@angular/cdk/drag-drop';
import { PlaylistSong } from '../models/PlaylistSong';
import { Recommendation } from '../models/Recommendation';
import { PlayerService } from '../services/player';
import { strategyLabel } from '../labels';

@Component({
  selector: 'app-playlist-detail',
  imports: [FormsModule,RouterLink, CdkDropList, CdkDrag, CdkDragHandle],
  standalone: true,
  templateUrl: './playlist-detail.html',
})
export class PlaylistDetail implements OnInit {
 private api = inject(PlaylistService);
  private songApi = inject(SongService);
  private route = inject(ActivatedRoute);
  readonly player = inject(PlayerService);

  readonly label = strategyLabel;

  id = Number(this.route.snapshot.paramMap.get('id'));
  playlist = signal<Playlist | null>(null);
  library = signal<Song[]>([]);
  recommendations = signal<Recommendation[]>([]);
  strategies = signal<string[]>([]);
  formats = signal<string[]>([]);
  strategy = 'RANDOM';
  error = signal<string | null>(null);

  available = computed(() => {
    const inPlaylist = new Set(this.playlist()?.songs.map(i => i.song.id) ?? []);
    return this.library().filter(s => !inPlaylist.has(s.id));
  });

  totalMinutes = computed(() => {
    const seconds = this.playlist()?.songs.reduce((t, i) => t + i.song.durationSecond, 0) ?? 0;
    return Math.round(seconds / 60);
  });

  ngOnInit() {
    this.api.get(this.id).subscribe({
      next: p => this.playlist.set(p),
      error: e => this.fail(e),
    });
    this.songApi.list().subscribe({ next: s => this.library.set(s), error: e => this.fail(e) });
    this.api.strategies().subscribe(list => {
      this.strategies.set(list);
      this.strategy = list.includes('RANDOM') ? 'RANDOM' : (list[0] ?? 'RANDOM');
    });
    this.api.exportFormats().subscribe(list => this.formats.set(list));
    this.loadRecommendations();
  }

  // ---------- contenu de la playlist ----------

  add(songId: number) {
    this.api.addSong(this.id, songId).subscribe({
      next: p => this.contentChanged(p),
      error: e => this.fail(e),
    });
  }

  remove(songId: number) {
    this.api.removeSong(this.id, songId).subscribe({
      next: p => this.contentChanged(p),
      error: e => this.fail(e),
    });
  }

  drop(event: CdkDragDrop<PlaylistSong[]>) {
    const current = this.playlist();
    if (!current || event.previousIndex === event.currentIndex) return;

    const items = [...current.songs];
    moveItemInArray(items, event.previousIndex, event.currentIndex);
    this.playlist.set({ ...current, songs: items.map((item, i) => ({ ...item, position: i + 1 })) });

    this.api.reorder(this.id, items.map(item => item.song.id)).subscribe({
      next: p => { this.playlist.set(p); this.error.set(null); },
      error: e => { this.playlist.set(current); this.fail(e); },
    });
  }

  shuffle() {
    this.api.shuffle(this.id, this.strategy).subscribe({
      next: p => { this.playlist.set(p); this.error.set(null); },
      error: e => this.fail(e),
    });
  }

  // ---------- lecture ----------

  play(songId?: number) {
    this.player.play(this.id, songId);
  }

  isPlaying(songId: number): boolean {
    const s = this.player.status();
    return !!s && s.status !== 'STOPPED' && s.playlistId === this.id && s.current?.songId === songId;
  }

  // ---------- export ----------

  exportUrl(format: string): string {
    return this.api.exportUrl(this.id, format);
  }

  // ---------- utilitaires ----------

  format(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = String(seconds % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  /** Après un ajout ou un retrait : la liste change, donc les recommandations aussi. */
  private contentChanged(p: Playlist) {
    this.playlist.set(p);
    this.error.set(null);
    this.loadRecommendations();
  }

  private loadRecommendations() {
    this.api.recommendations(this.id, 8).subscribe({
      next: r => this.recommendations.set(r),
      error: () => this.recommendations.set([]),
    });
  }

  private fail(e: { error?: { detail?: string } }) {
    this.error.set(e.error?.detail ?? "Erreur de communication avec l'API");
  }
}