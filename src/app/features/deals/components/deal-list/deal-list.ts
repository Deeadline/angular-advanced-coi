import { Component, input, output } from '@angular/core';
import { MatNavList } from '@angular/material/list';
import { Deal } from '../../models/deal.model';
import { DealListItem } from '../deal-list-item/deal-list-item';

@Component({
  imports: [MatNavList, DealListItem],
  selector: 'app-deal-list',
  styles: ``,
  template: `
    <mat-nav-list>
      @for (deal of deals(); track deal.id) {
        <app-deal-list-item [deal]="deal" [selected]="deal.id === selectedId()" (dealSelected)="dealSelected.emit($event)" />
      }
    </mat-nav-list>
  `,
})
export class DealList {
  readonly deals = input.required<readonly Deal[]>();
  readonly selectedId = input<string>();
  readonly dealSelected = output<string>();
}


