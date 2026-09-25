import { Service } from '@angular/core';
import { Deal } from '../models/deal.model';

// Simulates network latency so loading UI states are actually observable.
const FAKE_LATENCY_MS = 400;

// Flat mock dataset — covers: normal item, long text, missing optional field, closed/inactive item,
// zero-value edge case, and repeated items for list rendering.
export const MOCK_DEALS: readonly Deal[] = [
  {
    id: '1',
    title: 'Enterprise License — Tech Solutions',
    value: 48000,
    stage: 'negotiation',
    contact: 'Anna Kowalska',
    description: 'Annual enterprise license for 50 seats. Awaiting legal review.',
    isPublic: true,
    tasks: [
      { id: '1-1', title: 'Send revised proposal', priority: 'high', done: false, dueDate: '2026-03-15' },
      { id: '1-2', title: 'Schedule call with legal', priority: 'medium', done: true, dueDate: '2026-03-10' },
    ],
  },
  {
    id: '2',
    title: 'Pilot Program — DataFlow',
    value: 12000,
    stage: 'new',
    contact: 'Marek Nowak',
    description: 'Pilot rollout for 3 teams before expanding company-wide.',
    isPublic: false,
    tasks: [],
  },
  {
    id: '3',
    title: 'Design Workshop — Creative Studio Collective',
    value: 5000,
    stage: 'proposal',
    contact: '',
    description:
      'Multi-day, on-site design workshop covering brand identity, design system foundations, ' +
      'and a follow-up review session four weeks later. Scope still being scoped with the client.',
    isPublic: true,
    tasks: [{ id: '3-1', title: 'Confirm workshop dates', priority: 'medium', done: false }],
  },
  {
    id: '4',
    title: 'Renewal — BuildRight',
    value: 24000,
    stage: 'closed-lost',
    contact: 'Piotr Zieliński',
    description: 'Client decided not to renew after internal budget cuts.',
    isPublic: false,
    tasks: [],
  },
  {
    id: '5',
    title: 'Website Revamp — Northwind',
    value: 0,
    stage: 'closed-won',
    contact: 'Ola Wiśniewska',
    description: 'Scope reduced to zero after the client paused the initiative.',
    isPublic: false,
    tasks: [],
  },
  {
    id: '6',
    title: 'Onboarding — Vertex Analytics',
    value: 8000,
    stage: 'new',
    contact: '',
    description: 'Initial onboarding package for a newly signed account.',
    isPublic: true,
    tasks: [],
  },
];

@Service()
export class DealsApi {
  searchDeals(filterText: string): Promise<readonly Deal[]> {
    const needle = filterText.trim().toLowerCase();
    const results = needle
      ? MOCK_DEALS.filter((deal) => deal.title.toLowerCase().includes(needle))
      : MOCK_DEALS;
    return this.delay(results);
  }

  private delay<T>(value: T): Promise<T> {
    return new Promise((resolve) => setTimeout(() => resolve(value), FAKE_LATENCY_MS));
  }
}
