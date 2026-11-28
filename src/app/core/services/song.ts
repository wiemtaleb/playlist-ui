import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Song } from '../models/Song';
import { environment } from '../../../environments/environment.development';

@Injectable({ providedIn: 'root' })
export class SongService {
  private http = inject(HttpClient);

  list(genre?: string) {
    let params = new HttpParams();
    if (genre) {
      params = params.set('genre', genre);
    }
    return this.http.get<Song[]>(`${environment.apiUrl}/songs`, { params });
  }
}