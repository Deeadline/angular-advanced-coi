import { Component, computed, inject, input, resource, signal } from '@angular/core';
import { Router } from '@angular/router';
import { DealsApi } from '../../data/deals-api';
import { DealList } from '../../components/deal-list/deal-list';
import { DealView } from '../../components/deal-view/deal-view';

@Component({
  imports: [DealList, DealView],
  selector: 'app-deals-page',
  styles: ``,
  templateUrl: './deals-page.html',
})
export class DealsPage {
  private readonly dealsApi = inject(DealsApi);
  private readonly router = inject(Router);

  // Bound automatically from the ':id' route param via withComponentInputBinding().
  readonly id = input<string>();

  protected readonly filterText = signal('');
  protected readonly editMode = signal(false);

  protected readonly dealsResource = resource({
    defaultValue: [],
    params: () => this.filterText(),
    loader: ({ params }) => this.dealsApi.searchDeals(params),
  });

  protected readonly selectedDeal = computed(() =>
    this.dealsResource.value().find((deal) => deal.id === this.id()),
  );

  protected onFilterInput(value: string): void {
    this.filterText.set(value);
  }

  protected selectDeal(id: string): void {
    this.editMode.set(false);
    this.router.navigate(['/deals', id]);
  }

  protected startEdit(): void {
    this.editMode.set(true);
  }

  protected startNewDeal(): void {
    this.editMode.set(true);
  }
}

