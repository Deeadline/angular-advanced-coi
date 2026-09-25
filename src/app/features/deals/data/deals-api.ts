import { HttpClient } from '@angular/common/http';
import { Service, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { components } from '../../../core/model/api.model';
import { Deal, DealTask } from '../models/deal.model';
import {
  TaskDraft,
  toDealUpdateRequest,
  toDomainDeal,
  toDomainTask,
  toTaskCreateRequest,
  toTaskUpdateRequest,
} from './deal.mapper';

type ApiDeal = components['schemas']['Deal'];
type ApiTask = components['schemas']['Task'];
type PagingObjectDeal = components['schemas']['PagingObject_Deal'];

@Service()
export class DealsApi {
  private readonly http = inject(HttpClient);

  searchDeals(filterText: string): Observable<readonly Deal[]> {
    const needle = filterText.trim().toLowerCase();

    // Server has no `q` param on GET /deals — filter client-side after mapping.
    return this.http.get<PagingObjectDeal>('/deals').pipe(
      map((res) => (res.items ?? []).map(toDomainDeal)),
      map((deals) => (needle ? deals.filter((deal) => deal.title.toLowerCase().includes(needle)) : deals)),
    );
  }

  getDeal(id: string): Observable<Deal> {
    return this.http.get<ApiDeal>(`/deals/${id}`).pipe(map(toDomainDeal));
  }

  updateDeal(id: string, patch: Partial<Deal>): Observable<Deal> {
    return this.http.put<ApiDeal>(`/deals/${id}`, toDealUpdateRequest(patch)).pipe(map(toDomainDeal));
  }

  getTasks(dealId: string): Observable<readonly DealTask[]> {
    return this.http
      .get<ApiTask[]>(`/deals/${dealId}/tasks`)
      .pipe(map((tasks) => tasks.map((task) => toDomainTask(task, dealId))));
  }

  addTask(dealId: string, draft: TaskDraft): Observable<DealTask> {
    return this.http
      .post<ApiTask>(`/deals/${dealId}/tasks`, toTaskCreateRequest(draft))
      .pipe(map((task) => toDomainTask(task, dealId)));
  }

  updateTask(dealId: string, taskId: string, patch: Partial<DealTask>): Observable<DealTask> {
    return this.http
      .patch<ApiTask>(`/deals/${dealId}/tasks/${taskId}`, toTaskUpdateRequest(patch))
      .pipe(map((task) => toDomainTask(task, dealId)));
  }

  deleteTask(dealId: string, taskId: string): Observable<void> {
    return this.http.delete<void>(`/deals/${dealId}/tasks/${taskId}`);
  }
}
