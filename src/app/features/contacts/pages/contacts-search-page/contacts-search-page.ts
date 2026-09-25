import { Component, inject, input, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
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
  private readonly router = inject(Router);

  // Bound automatically from the '?q=' query param via withComponentInputBinding().
  // Angular sets this to undefined (not the input() default) when the param is absent, so coalesce it.
  readonly q = input('');

  protected readonly filterText = linkedSignal(() => this.q() ?? '');

  protected readonly contactsResource = rxResource({
    defaultValue: MOCK_CONTACTS,
    params: () => this.filterText(),
    stream: ({ params }) => this.contactsApi.searchContacts(params),
  });

  protected onSearch(query: string): void {
    this.filterText.set(query);
    void this.router.navigate([], { queryParams: { q: query || null }, queryParamsHandling: 'merge', replaceUrl: true });
  }
}
