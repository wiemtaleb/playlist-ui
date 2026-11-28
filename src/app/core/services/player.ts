import { Observable } from "rxjs";
import { PlayerStatus } from "../models/PlayerStatus";
import { inject, Injectable, signal } from "@angular/core";
import { environment } from "../../../environments/environment";
import { HttpClient } from "@angular/common/http";

@Injectable({ providedIn: 'root' })
export class PlayerService {
  private http = inject(HttpClient);
  private base = `${environment.apiUrl}/player`;

  /** État partagé par toute l'application (barre de lecture, pages de détail...). */
  readonly status = signal<PlayerStatus | null>(null);
  readonly error = signal<string | null>(null);

  refresh() {
    this.http.get<PlayerStatus>(`${this.base}/status`).subscribe({
      next: s => this.status.set(s),
      error: () => this.status.set(null),
    });
  }

  setStatus(s: PlayerStatus) {
    this.status.set(s);
  }

  play(playlistId: number, startSongId?: number) {
    this.apply(this.http.post<PlayerStatus>(`${this.base}/play`,
      { playlistId, startSongId: startSongId ?? null }));
  }
  pause()    { this.apply(this.http.post<PlayerStatus>(`${this.base}/pause`, null)); }
  resume()   { this.apply(this.http.post<PlayerStatus>(`${this.base}/resume`, null)); }
  next()     { this.apply(this.http.post<PlayerStatus>(`${this.base}/next`, null)); }
  previous() { this.apply(this.http.post<PlayerStatus>(`${this.base}/previous`, null)); }
  stop()     { this.apply(this.http.post<PlayerStatus>(`${this.base}/stop`, null)); }

  private apply(call: Observable<PlayerStatus>) {
    call.subscribe({
      next: s => { this.status.set(s); this.error.set(null); },
      error: e => this.error.set(e.error?.detail ?? 'Erreur du lecteur'),
    });
  }
}