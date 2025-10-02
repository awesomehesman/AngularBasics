import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Crew } from './crew/crew';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Crew],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Project101');
}
