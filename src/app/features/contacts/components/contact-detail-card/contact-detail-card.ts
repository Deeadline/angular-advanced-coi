import { Component, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { MatCard, MatCardHeader, MatCardTitle, MatCardContent } from '@angular/material/card';
import { Avatar } from '../../../../shared/ui/avatar/avatar';
import { Contact } from '../../models/contact.model';
import { ContactStatusBadge } from '../contact-status-badge/contact-status-badge';

@Component({
  imports: [DatePipe, MatCard, MatCardHeader, MatCardTitle, MatCardContent, Avatar, ContactStatusBadge],
  selector: 'app-contact-detail-card',
  styles: ``,
  template: `
    <mat-card>
      <mat-card-header>
        <div class="flex flex-1 items-center gap-4">
          <app-avatar
            [avatarUrl]="contact().avatarUrl"
            [firstName]="contact().firstName"
            [lastName]="contact().lastName"
          />
          <div class="min-w-0 flex-1">
            <mat-card-title>
              <div class="flex flex-wrap items-center gap-3">
                <span>{{ contact().firstName }} {{ contact().lastName }}</span>
                <app-contact-status-badge [status]="contact().status" />
              </div>
            </mat-card-title>
            <p class="text-body-medium text-on-surface-variant">{{ contact().company }}</p>
          </div>
        </div>
      </mat-card-header>

      <mat-card-content>
        <dl class="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <dt class="text-label-large font-medium">Email</dt>
            <dd class="mt-1 text-body-large">{{ contact().email }}</dd>
          </div>
          <div>
            <dt class="text-label-large font-medium">Phone</dt>
            <dd class="mt-1 text-body-large">{{ contact().phone }}</dd>
          </div>
          <div>
            <dt class="text-label-large font-medium">Created</dt>
            <dd class="mt-1 text-body-large">{{ contact().createdAt | date: 'MMMM d, y' }}</dd>
          </div>
          <div>
            <dt class="text-label-large font-medium">Status</dt>
            <dd class="mt-1 text-body-large capitalize">{{ contact().status }}</dd>
          </div>
        </dl>

        @if (contact().notes) {
          <div class="mt-4">
            <p class="text-label-large font-medium">Notes</p>
            <p class="mt-1 text-body-large text-on-surface-variant">{{ contact().notes }}</p>
          </div>
        }
      </mat-card-content>
    </mat-card>
  `,
})
export class ContactDetailCard {
  readonly contact = input.required<Contact>();
}
