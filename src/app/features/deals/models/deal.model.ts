export type DealStage = 'new' | 'proposal' | 'negotiation' | 'closed-won' | 'closed-lost';

export interface DealTask {
  readonly id: string;
  readonly dealId: string;
  readonly title: string;
  readonly priority: 'low' | 'medium' | 'high';
  readonly done: boolean;
  readonly dueDate?: string;
}

export interface Deal {
  readonly id: string;
  readonly title: string;
  readonly value: number;
  readonly stage: DealStage;
  readonly contact: string;
  readonly description: string;
  readonly isPublic: boolean;
  readonly tasks: readonly DealTask[];
}

export const DealDraft: Deal = {
  id: '',
  title: '',
  value: 0,
  stage: 'new',
  contact: '',
  description: '',
  isPublic: false,
  tasks: [],
};
