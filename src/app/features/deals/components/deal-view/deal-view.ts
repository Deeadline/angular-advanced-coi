import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Deal } from '../../models/deal.model';
import { StageBadge } from '../stage-badge/stage-badge';

@Component({
  imports: [CurrencyPipe, StageBadge],
  selector: 'app-deal-view',
  styles: ``,
  template: `
    <section class="rounded-medium border border-outline-variant p-5">
      <header class="flex items-start justify-between gap-4">
        <h2 class="text-title-large font-semibold">{{ deal().title }}</h2>
        <div class="flex shrink-0 items-center gap-3">
          <app-stage-badge [stage]="deal().stage" />
          <button
            type="button"
            class="rounded-medium border border-outline px-3 py-1 text-label-large"
            (click)="edit.emit()"
          >
            Edit
          </button>
        </div>
      </header>

      @if (deal().description) {
        <p class="mt-3 text-body-medium text-on-surface-variant">{{ deal().description }}</p>
      }

      <dl class="mt-6 grid grid-cols-3 gap-4">
        <div>
          <dt class="text-label-large font-medium">Value</dt>
          <dd class="mt-1 text-body-large">{{ deal().value | currency: 'USD' : 'symbol' : '1.0-0' }}</dd>
        </div>
        <div>
          <dt class="text-label-large font-medium">Contact</dt>
          <dd class="mt-1 text-body-large">{{ deal().contact || '—' }}</dd>
        </div>
        <div>
          <dt class="text-label-large font-medium">Public</dt>
          <dd class="mt-1 text-body-large">{{ deal().isPublic ? 'Yes' : 'No' }}</dd>
        </div>
      </dl>
    </section>

    <section class="mt-4 rounded-medium border border-outline-variant p-5 text-body-medium text-on-surface-variant">
      🚧 Tasks — coming in a later slice
    </section>
  `,
})
export class DealView {
  readonly deal = input.required<Deal>();
  readonly edit = output<void>();
}

