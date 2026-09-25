import { Component, inject, input } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Option } from '@angular/aria/listbox';
import { Deal } from '../../models/deal.model';
import { StageBadge } from '../stage-badge/stage-badge';

@Component({
  imports: [CurrencyPipe, StageBadge],
  selector: 'app-deal-list-item',
  hostDirectives: [
    {
      directive: Option,
      inputs: ['value', 'label'],
    },
  ],
  host: {
    class: 'flex cursor-pointer items-center gap-4 rounded-extra-small px-3 py-2',
    '[class.bg-primary-container]': 'option.selected()',
    '[class.text-on-primary-container]': 'option.selected()',
    '[class.ring-2]': 'option.active()',
    '[class.ring-primary]': 'option.active()',
  },
  styles: `
    :host:not([aria-selected='true']):hover {
      background-color: var(--mat-sys-surface-container-high);
    }
  `,
  template: `
    <div class="min-w-0 flex-1" >
      <p class="truncate text-title-medium">{{ deal().title }}</p>
      <p class="deal-amount text-body-medium" [class.text-on-surface-variant]="!option.selected()">
        {{ deal().value | currency: 'USD' : 'symbol' : '1.0-0' }}
      </p>
    </div>
    <app-stage-badge [stage]="deal().stage" />
  `,
})
export class DealListItem {
  readonly deal = input.required<Deal>();

  // Reads the selection/active-focus state driven by the parent `ngListbox`.
  protected readonly option = inject(Option);
}

