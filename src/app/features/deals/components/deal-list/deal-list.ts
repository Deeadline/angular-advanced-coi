import { Component, input, output } from '@angular/core';
import { Deal } from '../../models/deal.model';
import { DealListItem } from '../deal-list-item/deal-list-item';

@Component({
  imports: [DealListItem],
  selector: 'app-deal-list',
  styles: ``,
  template: `
    <div class="flex flex-col gap-1">
      @for (deal of deals(); track deal.id) {
        <app-deal-list-item [deal]="deal" [selected]="deal.id === selectedId()" (dealSelected)="dealSelected.emit($event)" />
      }
    </div>
  `,
})
export class DealList {
  readonly deals = input.required<readonly Deal[]>();
  readonly selectedId = input<string>();
  readonly dealSelected = output<string>();
}

