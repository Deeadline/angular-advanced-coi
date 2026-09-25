import { Component, computed, input, output, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import type { Highlightable } from '@angular/cdk/a11y';
import { Deal } from '../../models/deal.model';
import { StageBadge } from '../stage-badge/stage-badge';

@Component({
  imports: [CurrencyPipe, StageBadge],
  selector: 'app-deal-list-item',
  host: {
    role: 'option',
    class: 'flex cursor-pointer items-center gap-4 rounded-extra-small px-3 py-2',
    '[id]': 'optionId()',
    '[attr.aria-selected]': 'selected()',
    '[class.bg-primary-container]': 'selected()',
    '[class.text-on-primary-container]': 'selected()',
    '[class.ring-2]': 'active()',
    '[class.ring-primary]': 'active()',
    '(click)': 'dealSelected.emit(deal().id)',
  },
  styles: `
    :host:not([aria-selected='true']):hover {
      background-color: var(--mat-sys-surface-container-high);
      --child-seleted-override: 'true';
    }
    :host([aria-selected='true']) .deal-amount{ border: 1px solid red }
  `,
  template: `
    <div class="min-w-0 flex-1">
      <p class="truncate text-title-medium">{{ deal().title }}</p>
      <p class="deal-amount text-body-medium" [class.text-on-surface-variant]="!selected()">
        {{ deal().value | currency: 'USD' : 'symbol' : '1.0-0' }}
      </p>
    </div>
    <app-stage-badge [stage]="deal().stage" />
  `,
})
export class DealListItem implements Highlightable {
  readonly deal = input.required<Deal>();
  readonly selected = input(false);
  readonly dealSelected = output<string>();

  // @HostBinding('id') get id() { return 123 }
  // @HostListener('click') clickHandler() { }

  // Public: read by the parent listbox to build its `aria-activedescendant`.
  readonly optionId = computed(() => `deal-option-${this.deal().id}`);
  protected readonly active = signal(false);

  getLabel(): string {
    return this.deal().title;
  }

  setActiveStyles(): void {
    this.active.set(true);
  }

  setInactiveStyles(): void {
    this.active.set(false);
  }
}
