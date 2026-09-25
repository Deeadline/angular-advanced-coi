import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Avatar } from '../../../../shared/ui/avatar/avatar';
import { Contact } from '../../models/contact.model';
import { ContactStatusBadge } from '../contact-status-badge/contact-status-badge';

@Component({
  imports: [RouterLink, Avatar, ContactStatusBadge],
  selector: 'app-contact-card',
  host: { class: 'block' },
  styles: ``,
  template: `
    <a
      [routerLink]="['/contacts', contact().id]"
      class="flex gap-4 rounded-medium border border-outline-variant bg-surface-container-low p-4 transition-colors hover:bg-surface-container-high"
    >
      <app-avatar
        [avatarUrl]="contact().avatarUrl"
        [firstName]="contact().firstName"
        [lastName]="contact().lastName"
      />
      <div class="min-w-0 flex-1">
        <p class="truncate text-title-medium">{{ contact().firstName }} {{ contact().lastName }}</p>
        <p class="truncate text-body-medium text-on-surface-variant">{{ contact().company }}</p>
        <p class="truncate text-body-medium text-on-surface-variant">{{ contact().email }}</p>
        <app-contact-status-badge [status]="contact().status" class="mt-2 inline-block" />
      </div>
    </a>
  `,
})
export class ContactCard {
  readonly contact = input.required<Contact>();
}
