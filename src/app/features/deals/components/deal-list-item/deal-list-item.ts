import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Deal } from '../../models/deal.model';
import { StageBadge } from '../stage-badge/stage-badge';

@Component({
  imports: [CurrencyPipe, StageBadge],
  selector: 'app-deal-list-item',
  styles: ``,
  template: `
    <button
      type="button"
      class="flex w-full items-center justify-between gap-3 rounded-medium px-3 py-2.5 text-left transition-colors hover:bg-surface-container"
      [class.bg-primary-container]="selected()"
      [class.text-on-primary-container]="selected()"
      [attr.aria-pressed]="selected()"
      (click)="dealSelected.emit(deal().id)"
    >
      <span class="min-w-0">
        <span class="block truncate text-body-large font-medium">{{ deal().title }}</span>
        <span class="block text-body-small opacity-80">{{ deal().value | currency: 'USD' : 'symbol' : '1.0-0' }}</span>
      </span>
      <app-stage-badge [stage]="deal().stage" />
    </button>
  `,
})
export class DealListItem {
  readonly deal = input.required<Deal>();
  readonly selected = input(false);
  readonly dealSelected = output<string>();
}

