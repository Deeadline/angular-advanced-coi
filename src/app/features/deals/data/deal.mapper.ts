import { components } from '../../../core/model/api.model';
import { Deal, DealTask } from '../models/deal.model';

type ApiDeal = components['schemas']['Deal'];
type ApiDealUpdateRequest = components['schemas']['DealUpdateRequest'];
type ApiTask = components['schemas']['Task'];
type ApiTaskCreateRequest = components['schemas']['TaskCreateRequest'];
type ApiTaskUpdateRequest = components['schemas']['TaskUpdateRequest'];

export interface TaskDraft {
  readonly title: string;
  readonly dueDate?: string;
  readonly priority?: DealTask['priority'];
}

// API list/get-deal responses never embed tasks — callers use DealsApi.getTasks() separately.
export function toDomainDeal(apiDeal: ApiDeal): Deal {
  return {
    id: apiDeal.id ?? '',
    title: apiDeal.title ?? '',
    value: apiDeal.value ?? 0,
    stage: apiDeal.stage ?? 'new',
    contact: apiDeal.contactId ?? '',
    description: apiDeal.description ?? '',
    isPublic: apiDeal.public ?? false,
    tasks: [],
  };
}

export function toDealUpdateRequest(patch: Partial<Deal>): ApiDealUpdateRequest {
  const request: ApiDealUpdateRequest = {};

  if (patch.title !== undefined) request.title = patch.title;
  if (patch.value !== undefined) request.value = patch.value;
  if (patch.stage !== undefined) request.stage = patch.stage;
  if (patch.description !== undefined) request.description = patch.description;
  if (patch.contact !== undefined) request.contactId = patch.contact;
  if (patch.isPublic !== undefined) request.public = patch.isPublic;

  return request;
}

// API task responses never carry `dealId` — it's known from the request path, not the payload.
export function toDomainTask(apiTask: ApiTask, dealId: string): DealTask {
  return {
    id: apiTask.id ?? '',
    dealId,
    title: apiTask.title ?? '',
    priority: apiTask.priority ?? 'medium',
    done: apiTask.completed ?? false,
    dueDate: apiTask.dueDate,
  };
}

export function toTaskCreateRequest(draft: TaskDraft): ApiTaskCreateRequest {
  return {
    title: draft.title,
    dueDate: draft.dueDate,
    priority: draft.priority,
  };
}

export function toTaskUpdateRequest(patch: Partial<DealTask>): ApiTaskUpdateRequest {
  const request: ApiTaskUpdateRequest = {};

  if (patch.title !== undefined) request.title = patch.title;
  if (patch.dueDate !== undefined) request.dueDate = patch.dueDate;
  if (patch.priority !== undefined) request.priority = patch.priority;
  if (patch.done !== undefined) request.completed = patch.done;

  return request;
}
