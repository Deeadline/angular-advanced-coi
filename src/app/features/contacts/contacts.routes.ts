import { Routes } from '@angular/router';
import { ContactsSearchPage } from './pages/contacts-search-page/contacts-search-page';
import { ContactDetailPage } from './pages/contact-detail-page/contact-detail-page';

export const CONTACTS_ROUTES: Routes = [
  { path: '', component: ContactsSearchPage },
  { path: ':id', component: ContactDetailPage },
];
