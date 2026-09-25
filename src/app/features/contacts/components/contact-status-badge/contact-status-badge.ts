import { Component, computed, input } from '@angular/core';
import { MatChip } from '@angular/material/chips';
import { ContactStatus } from '../../models/contact.model';

// Maps each status to an existing Material semantic token pair via chip CSS custom properties —
// mirrors features/deals/components/stage-badge's approach for its own StageBadge.
const STATUS_TOKENS: Record<ContactStatus, { container: string; label: string }> = {
  customer: { container: 'var(--mat-sys-primary-container)', label: 'var(--mat-sys-on-primary-container)' },
  lead: { container: 'var(--mat-sys-secondary-container)', label: 'var(--mat-sys-on-secondary-container)' },
  prospect: { container: 'var(--mat-sys-tertiary-container)', label: 'var(--mat-sys-on-tertiary-container)' },
  churned: { container: 'var(--mat-sys-error-container)', label: 'var(--mat-sys-on-error-container)' },
};

@Component({
  imports: [MatChip],
  selector: 'app-contact-status-badge',
  styles: ``,
  template: `
    <mat-chip
      disableRipple
      [style.--mat-chip-elevated-container-color]="tokens().container"
      [style.--mat-chip-label-text-color]="tokens().label"
    >
      {{ status() }}
    </mat-chip>
  `,
})
export class ContactStatusBadge {
  readonly status = input.required<ContactStatus>();
  protected readonly tokens = computed(() => STATUS_TOKENS[this.status()]);
}
