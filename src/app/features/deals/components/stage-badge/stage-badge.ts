import { Component, computed, input } from '@angular/core';
import { MatChip } from '@angular/material/chips';
import { DealStage } from '../../models/deal.model';

// Maps each stage to an existing Material semantic token pair via chip CSS custom properties —
// no raw palette colors introduced (see https://material.angular.dev/components/chips/styling).
const STAGE_TOKENS: Record<DealStage, { container: string; label: string }> = {
  new: { container: 'var(--mat-sys-surface-container-high)', label: 'var(--mat-sys-on-surface-variant)' },
  proposal: { container: 'var(--mat-sys-secondary-container)', label: 'var(--mat-sys-on-secondary-container)' },
  negotiation: { container: 'var(--mat-sys-tertiary-container)', label: 'var(--mat-sys-on-tertiary-container)' },
  'closed-won': { container: 'var(--mat-sys-primary-container)', label: 'var(--mat-sys-on-primary-container)' },
  'closed-lost': { container: 'var(--mat-sys-error-container)', label: 'var(--mat-sys-on-error-container)' },
};

@Component({
  imports: [MatChip],
  selector: 'app-stage-badge',
  styles: ``,
  template: `
    <mat-chip
      disableRipple
      [style.--mat-chip-elevated-container-color]="tokens().container"
      [style.--mat-chip-label-text-color]="tokens().label"
    >
      {{ stage() }}
    </mat-chip>
  `,
})
export class StageBadge {
  readonly stage = input.required<DealStage>();
  protected readonly tokens = computed(() => STAGE_TOKENS[this.stage()]);
}


