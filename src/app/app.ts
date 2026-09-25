import { ApplicationRef, ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbar } from '@angular/material/toolbar';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbar],
  selector: 'app-root',
  styles: [],
  templateUrl: './app.html',
})
export class App {
  title = signal('');
}

// new Set([...new Set(), item]);

// Es2026 Set operation

// (new Set()).difference
// (new Set()).intersection
// (new Set()).union(new Set(item))
