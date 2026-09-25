import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { ContactsApi } from '../../data/contacts-api';
import { MOCK_CONTACTS } from '../../data/mock-contacts';
import { ContactSearchForm } from '../../components/contact-search-form/contact-search-form';
import { ContactCard } from '../../components/contact-card/contact-card';

@Component({
  imports: [ContactSearchForm, ContactCard, MatProgressSpinner],
  selector: 'app-contacts-search-page',
  styles: ``,
  templateUrl: './contacts-search-page.html',
})
export class ContactsSearchPage {
  private readonly contactsApi = inject(ContactsApi);

  protected readonly filterText = signal('');

  protected readonly contactsResource = rxResource({
    defaultValue: MOCK_CONTACTS,
    params: () => this.filterText(),
    stream: ({ params }) => this.contactsApi.searchContacts(params),
  });

  protected onSearch(query: string): void {
    this.filterText.set(query);
  }
}
