import { Component, Injector, inject, input, output, viewChildren } from '@angular/core';
import { ActiveDescendantKeyManager } from '@angular/cdk/a11y';
import { Deal } from '../../models/deal.model';
import { DealListItem } from '../deal-list-item/deal-list-item';

@Component({
  imports: [DealListItem],
  selector: 'app-deal-list',
  template: `
    <div
      role="listbox"
      aria-label="Deals"
      class="flex flex-col gap-1"
      tabindex="0"
      [attr.aria-activedescendant]="keyManager.activeItem?.optionId()"
      (keydown)="onKeydown($event)"
    >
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

  private readonly items = viewChildren(DealListItem);
  protected readonly keyManager = new ActiveDescendantKeyManager(this.items, inject(Injector))
    .withVerticalOrientation()
    .withTypeAhead()
    .withWrap();

  // ActiveDescendantKeyManager moves the "virtual focus"; Enter/Space still has to trigger selection ourselves.
  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'Enter' || event.key === ' ') {
      const active = this.keyManager.activeItem;
      if (active) {
        event.preventDefault();
        active.dealSelected.emit(active.deal().id);
      }
      return;
    }
    this.keyManager.onKeydown(event);
  }
}


