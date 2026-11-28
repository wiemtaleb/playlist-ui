import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PlayerBar } from './player-bar/components/player-bar/player-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PlayerBar],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {}