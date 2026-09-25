import { Component, input, output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatListItem, MatListItemLine, MatListItemMeta, MatListItemTitle } from '@angular/material/list';
import { Deal } from '../../models/deal.model';
import { StageBadge } from '../stage-badge/stage-badge';

@Component({
  imports: [CurrencyPipe, StageBadge, MatListItem, MatListItemTitle, MatListItemLine, MatListItemMeta],
  selector: 'app-deal-list-item',
  // Native <button> defaults to text-align: center; mat-nav-list only resets this for mat-action-list.
  styles: `
    button {
      text-align: start;
    }
  `,
  template: `
    <button
      mat-list-item
      [activated]="selected()"
      [attr.aria-pressed]="selected()"
      (click)="dealSelected.emit(deal().id)"
    >
      <span matListItemTitle>{{ deal().title }}</span>
      <span matListItemLine>{{ deal().value | currency: 'USD' : 'symbol' : '1.0-0' }}</span>
      <span matListItemMeta><app-stage-badge [stage]="deal().stage" /></span>
    </button>
  `,
})
export class DealListItem {
  readonly deal = input.required<Deal>();
  readonly selected = input(false);
  readonly dealSelected = output<string>();
}


