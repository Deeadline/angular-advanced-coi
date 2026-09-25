import { RelatedDeal, RelatedTask } from '../models/contact.model';

// 🚧 Placeholder — static data only. No contact-scoped backend endpoint exists yet, and
// features/contacts must not import features/deals directly (see architecture rules).
export const MOCK_RELATED_DEALS: readonly RelatedDeal[] = [
  {
    id: '1',
    title: 'Enterprise License — Tech Solutions',
    description: 'Annual enterprise license for 50 seats',
    value: 48000,
    stage: 'negotiation',
  },
];

export const MOCK_RELATED_TASKS: readonly RelatedTask[] = [
  { id: '1-1', title: 'Send revised proposal', dueDate: '2026-03-15', priority: 'high', done: false },
  { id: '1-2', title: 'Schedule call with legal', dueDate: '2026-03-10', priority: 'medium', done: true },
];
