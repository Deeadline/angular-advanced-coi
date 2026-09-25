import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { Router } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatCard, MatCardContent } from '@angular/material/card';
import { DealsStore, partialStore, useDealsFiltered } from '../../state/deals.store';
import { DealList } from '../../components/deal-list/deal-list';
import { DealView } from '../../components/deal-view/deal-view';
import {
  DealEditForm,
  IMayHaveUnsavedChanges,
} from '../../components/deal-edit-form/deal-edit-form';
import { Deal } from '../../models/deal.model';
import { NeverPipe } from '@shared/pipes/never-pipe';

@Component({
  imports: [
    DealList,
    DealView,
    DealEditForm,
    MatButton,
    MatFormField,
    MatPrefix,
    MatInput,
    MatIcon,
    MatProgressSpinner,
    MatCard,
    MatCardContent,
    NeverPipe,
  ],
  selector: 'app-deals-page',
  styles: ``,
  templateUrl: './deals-page.html',
  providers: [
    DealsStore,
    {
      provide: partialStore,
      useExisting: DealsStore,
    },
  ],
  changeDetection: ChangeDetectionStrategy.Eager,
})
export class DealsPage {
  private readonly router = inject(Router);

  protected readonly store = inject(DealsStore);
  protected readonly partialStore2 = inject(partialStore);

  filtered = useDealsFiltered() // Hello React Hooks!

  // filteredDeals = useFilteredDeqlas // () => inject(Store)

  // filteredDeals = selectFilteredDeals(filter(), store())

  // Bound automatically from the ':id' route param via withComponentInputBinding().
  readonly id = input<string>('1');

  protected readonly displayMode = signal<'edit' | 'view'>('view');

  protected readonly dealsListLoading = this.store.selectLoadingById(() => 'deals-list');
  protected readonly dealLoading = this.store.selectLoadingById(() => `deal:${this.id()}`);
  protected readonly saveLoading = this.store.selectLoadingById(() => `save:${this.id()}`);

  // Capability / Role
  editorRef = viewChild(IMayHaveUnsavedChanges);

  constructor() {
    // Route :id drives the store's selected deal (single obvious trigger owner).

    // effect(() => this.store.selectDeal(this.id()));
    // this.store.selectDeal(() => this.id())

    //
    this.store.selectDeal(this.id /* {injector:} */);
  }

  saveDeal(deal: Deal): void {
    this.store.save(deal);
    this.displayMode.set('view');
  }

  protected onFilterInput(value: string): void {
    this.store.onFilterInput(value);
  }

  protected selectDeal(id: string): void {
    if (this.editorRef()?.hasUnsavedChanges()) return;

    this.displayMode.set('view');
    this.router.navigate(['/deals', id]);
  }

  protected startEdit(): void {
    this.displayMode.set('edit');
  }

  protected cancelEdit(): void {
    this.displayMode.set('view');
  }
}
