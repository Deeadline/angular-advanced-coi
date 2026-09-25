export type ContactStatus = 'lead' | 'prospect' | 'customer' | 'churned';

export interface Contact {
  readonly id: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly phone: string;
  readonly company: string;
  readonly status: ContactStatus;
  readonly avatarUrl: string;
  readonly notes: string;
  readonly createdAt: string;
}

// 🚧 Placeholder shapes — Related Deals/Tasks are static mock data for now (see data/mock-related.ts),
// kept feature-local rather than importing features/deals' models (features must not depend on each other).
export interface RelatedDeal {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly value: number;
  readonly stage: string;
}

export interface RelatedTask {
  readonly id: string;
  readonly title: string;
  readonly dueDate: string;
  readonly priority: 'low' | 'medium' | 'high';
  readonly done: boolean;
}
