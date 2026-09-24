import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  inject,
  input,
  output,
} from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import {
  MatCard,
  MatCardContent,
  MatCardHeader,
  MatCardActions,
  MatCardTitle,
} from '@angular/material/card';
import { MatButton } from '@angular/material/button';
import { Deal } from '../../models/deal.model';
import { StageBadge } from '../stage-badge/stage-badge';
import { MOCK_DEALS } from '../../data/deals-api';
import { DealsPage } from '../../pages/deals-page/deals-page';
import { App } from '../../../../app';

@Component({
  imports: [
    CurrencyPipe,
    StageBadge,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatCardActions,
    MatButton,
  ],
  selector: 'app-deal-view',
  styles: ``,
  template: `
    <mat-card>
      <mat-card-header>
        <mat-card-title class="flex items-center justify-between gap-4">
          <span>{{ deal.title }}</span>
          <app-stage-badge [stage]="deal.stage" />
        </mat-card-title>
      </mat-card-header>

      <mat-card-content>
        @if (deal.description) {
          <p class="text-body-medium text-on-surface-variant">{{ deal.description }}</p>
        }

        <dl class="mt-4 grid grid-cols-3 gap-4">
          <div>
            <dt class="text-label-large font-medium">Value</dt>
            <dd class="mt-1 text-body-large">
              {{ deal.value | currency: 'USD' : 'symbol' : '1.0-0' }}
            </dd>
          </div>
          <div>
            <dt class="text-label-large font-medium">Contact</dt>
            <dd class="mt-1 text-body-large">{{ deal.contact || '—' }}</dd>
          </div>
          <div>
            <dt class="text-label-large font-medium">Public</dt>
            <dd class="mt-1 text-body-large">{{ deal.isPublic ? 'Yes' : 'No' }}</dd>
          </div>
        </dl>
      </mat-card-content>

      <mat-card-actions>
        <button matButton="outlined" (click)="edit.emit()">Edit</button>
        <button matButton="outlined" (click)="random()">Random</button>
      </mat-card-actions>
    </mat-card>

    <mat-card class="mt-4">
      <mat-card-content class="text-body-medium text-on-surface-variant">
        🚧 Tasks — coming in a later slice
      </mat-card-content>
    </mat-card>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // changeDetection: ChangeDetectionStrategy.Eager,
})
export class DealView {
  random() {
    this.deal = MOCK_DEALS[Math.floor(Math.random() * MOCK_DEALS.length) % MOCK_DEALS.length];

    this.app.title.set(this.deal.title); // title.observersSet.forEach( o => o.markDirty() )
  }

  cdr = inject(ChangeDetectorRef);
  parent = inject(DealsPage);
  app = inject(App);

  ngOnInit() {
    setInterval(() => {
      this.random(); // ExpressionHasBeenChangedAfterHasBeenChecked

      // this.cdr.detectChanges(); // sync - V - check me & children
      // this.cdr.markForCheck(); // asnyc - ^ - recheck my ancestors
    }, 500);
  }

  // cdr.detechChanges()

  deal = MOCK_DEALS[0];

  readonly _deal = input.required<Deal>({ alias: 'deal' });
  readonly edit = output<void>();
}
