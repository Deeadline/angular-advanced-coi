import { components } from '../../../core/model/api.model';
import { Contact } from '../models/contact.model';

type ApiContact = components['schemas']['Contact'];

export function toDomainContact(apiContact: ApiContact): Contact {
  return {
    id: apiContact.id ?? '',
    firstName: apiContact.firstName ?? '',
    lastName: apiContact.lastName ?? '',
    email: apiContact.email ?? '',
    phone: apiContact.phone ?? '',
    company: apiContact.company ?? '',
    status: apiContact.status ?? 'lead',
    avatarUrl: apiContact.avatarUrl ?? '',
    notes: apiContact.notes ?? '',
    createdAt: apiContact.createdAt ?? '',
  };
}
