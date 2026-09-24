import { ApplicationRef, ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styles: [],
  templateUrl: './app.html',
  
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  title = signal('')

  app = inject(ApplicationRef)

  banana(){
    this.app.tick()
  }
}

