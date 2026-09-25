import { Component, computed, input, output } from '@angular/core';
import { Listbox } from '@angular/aria/listbox';
import { Deal } from '../../models/deal.model';
import { DealListItem } from '../deal-list-item/deal-list-item';

@Component({
  imports: [Listbox, DealListItem],
  selector: 'app-deal-list',
  template: `
    <div
      ngListbox
      aria-label="Deals"
      class="flex flex-col gap-1"
      selectionMode="explicit"
      [value]="selectedValue()"
      (valueChange)="onValueChange($event)"
    >
      @for (deal of deals(); track deal.id) {
        <app-deal-list-item ngListOption  [deal]="deal" [value]="deal.id" [label]="deal.title" />
      }
    </div>
  `,
})
export class DealList {
  readonly deals = input.required<readonly Deal[]>();
  readonly selectedId = input<string>();
  readonly dealSelected = output<string>();

  // The Listbox value model is array-based even for single selection.
  protected readonly selectedValue = computed<string[]>(() => {
    const id = this.selectedId();
    return id ? [id] : [];
  });

  protected onValueChange(value: readonly string[]): void {
    const [id] = value;
    if (id) {
      this.dealSelected.emit(id);
    }
  }
}


