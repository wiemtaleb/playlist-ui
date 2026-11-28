import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { PlaylistSummary } from '../models/PlaylistSummary';
import { Playlist } from '../models/Playlist';
import { PlaylistRequest } from '../models/PlaylistRequest';
import { Recommendation } from '../models/Recommendation';
import { QuickStartRequest } from '../models/QuickStartRequest';
import { QuickStartResponse } from '../models/QuickStartResponse';



@Injectable({ providedIn: 'root' })
export class PlaylistService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/playlists`;

  list() { return this.http.get<PlaylistSummary[]>(this.base); }
  get(id: number) { return this.http.get<Playlist>(`${this.base}/${id}`); }
  create(body: PlaylistRequest) { return this.http.post<Playlist>(this.base, body); }
  update(id: number, body: PlaylistRequest) { return this.http.put<Playlist>(`${this.base}/${id}`, body); }
  delete(id: number) { return this.http.delete<void>(`${this.base}/${id}`); }

  addSong(id: number, songId: number) {
    return this.http.post<Playlist>(`${this.base}/${id}/songs`, { songId });
  }
  removeSong(id: number, songId: number) {
    return this.http.delete<Playlist>(`${this.base}/${id}/songs/${songId}`);
  }
  reorder(id: number, songIds: number[]) {
    return this.http.put<Playlist>(`${this.base}/${id}/songs/reorder`, { songIds });
  }
  shuffle(id: number, strategy: string) {
    return this.http.post<Playlist>(`${this.base}/${id}/shuffle`, null, { params: { strategy } });
  }

  strategies() {
    return this.http.get<string[]>(`${environment.apiUrl}/shuffle-strategies`);
  }

  recommendations(id: number, limit = 8) {
    return this.http.get<Recommendation[]>(`${this.base}/${id}/recommendations`, { params: { limit } });
  }

  quickStart(body: QuickStartRequest) {
    return this.http.post<QuickStartResponse>(`${this.base}/quick-start`, body);
  }

  exportFormats() {
    return this.http.get<string[]>(`${environment.apiUrl}/export-formats`);
  }

  exportUrl(id: number, format: string): string {
    return `${this.base}/${id}/export?format=${encodeURIComponent(format)}`;
  }
}