import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { components } from '../../../core/model/api.model';
import { Contact } from '../models/contact.model';
import { toDomainContact } from './contact.mapper';

type ApiContactSearchResponse = components['schemas']['ContactSearchResponse'];
type ApiContact = components['schemas']['Contact'];

@Service()
export class ContactsApi {
  private readonly http = inject(HttpClient);

  searchContacts(query: string): Observable<readonly Contact[]> {
    // Always send `q` (even empty) — the backend's decodeURI(undefined) quirk otherwise
    // filters by the literal string "undefined" when the param is omitted.
    return this.http
      .get<ApiContactSearchResponse>('/contacts', { params: { q: query } })
      .pipe(map((res) => (res.contacts.items ?? []).map(toDomainContact)));
  }

  getContact(id: string): Observable<Contact> {
    return this.http.get<ApiContact>(`/contacts/${id}`).pipe(map(toDomainContact));
  }
}
