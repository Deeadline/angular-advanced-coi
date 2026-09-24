import { Component, computed, input } from '@angular/core';
import { DealStage } from '../../models/deal.model';

// Maps each stage to an existing Material semantic token pair — no raw palette colors introduced.
const STAGE_CLASSES: Record<DealStage, string> = {
  new: 'bg-surface-container-high text-on-surface-variant border border-outline-variant',
  proposal: 'bg-secondary-container text-on-secondary-container',
  negotiation: 'bg-tertiary-container text-on-tertiary-container',
  'closed-won': 'bg-primary-container text-on-primary-container',
  'closed-lost': 'bg-error-container text-on-error-container',
};

@Component({
  imports: [],
  selector: 'app-stage-badge',
  styles: ``,
  template: `
    <span class="inline-block rounded-full px-2.5 py-0.5 text-label-medium font-medium {{ classes() }}">
      {{ stage() }}
    </span>
  `,
})
export class StageBadge {
  readonly stage = input.required<DealStage>();
  protected readonly classes = computed(() => STAGE_CLASSES[this.stage()]);
}

