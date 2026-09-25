import { ApplicationRef, ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styles: [],
  templateUrl: './app.html',
})
export class App {
  title = signal('');
}
