import { Component, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { MatCard, MatCardHeader, MatCardTitle, MatCardContent } from '@angular/material/card';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatIcon } from '@angular/material/icon';
import { ContactsApi } from '../../data/contacts-api';
import { MOCK_RELATED_DEALS, MOCK_RELATED_TASKS } from '../../data/mock-related';
import { ContactDetailCard } from '../../components/contact-detail-card/contact-detail-card';

@Component({
  imports: [
    RouterLink,
    CurrencyPipe,
    DatePipe,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatProgressSpinner,
    MatIcon,
    ContactDetailCard,
  ],
  selector: 'app-contact-detail-page',
  styles: ``,
  templateUrl: './contact-detail-page.html',
})
export class ContactDetailPage {
  private readonly contactsApi = inject(ContactsApi);

  // Bound automatically from the ':id' route param via withComponentInputBinding().
  readonly id = input.required<string>();

  protected readonly contactResource = rxResource({
    params: () => this.id(),
    stream: ({ params: id }) => this.contactsApi.getContact(id),
  });

  // 🚧 Placeholder — static data only, no contact-scoped backend endpoint yet.
  protected readonly relatedDeals = MOCK_RELATED_DEALS;
  protected readonly relatedTasks = MOCK_RELATED_TASKS;
}
