import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PlayerService } from '../../../core/services/player';

@Component({
  selector: 'app-player-bar',
  imports: [RouterLink],
  standalone: true,
  templateUrl: './player-bar.html',
  styles: `
    .player {
      position: fixed; left: 0; right: 0; bottom: 0; z-index: 10;
      display: flex; align-items: center; gap: 1rem;
      padding: .75rem 1.25rem; background: #1f2540; color: #fff;
    }
    .now { flex: 1; display: flex; flex-direction: column; }
    .now span { color: #aab; font-size: .85rem; }
    .controls { display: flex; gap: .4rem; }
    .link { color: #9db6ff; font-size: .85rem; }
    .player-error {
      position: fixed; left: 0; right: 0; bottom: 3.5rem; z-index: 11;
      margin: 0; padding: .4rem 1.25rem; background: #d64545; color: #fff;
    }
  `,
})
export class PlayerBar implements OnInit{
    readonly player = inject(PlayerService);

  ngOnInit() {
    this.player.refresh();   
  }

}
