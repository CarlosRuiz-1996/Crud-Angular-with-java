import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { ZardCardComponent } from './shared/components/card/card.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ZardCardComponent,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('tasks');
}
