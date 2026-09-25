import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  resource,
  signal,
  untracked,
} from '@angular/core';
import { Router } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatCard, MatCardContent } from '@angular/material/card';
import { DealsApi, MOCK_DEALS } from '../../data/deals-api';
import { DealList } from '../../components/deal-list/deal-list';
import { DealView } from '../../components/deal-view/deal-view';
import { Deal } from '../../models/deal.model';

@Component({
  imports: [
    DealList,
    DealView,
    MatButton,
    MatFormField,
    MatPrefix,
    MatInput,
    MatIcon,
    MatProgressSpinner,
    MatCard,
    MatCardContent,
  ],
  selector: 'app-deals-page',
  styles: ``,
  templateUrl: './deals-page.html',

  changeDetection: ChangeDetectionStrategy.Eager,
})
export class DealsPage {
  private readonly dealsApi = inject(DealsApi);
  private readonly router = inject(Router);

  // Bound automatically from the ':id' route param via withComponentInputBinding().
  readonly id = input<string>();
  readonly deals = signal(MOCK_DEALS);

  // Sync, lazy - not computed until used, memoized, auto-tracks signals
  // readonly deal = computed(() => this.deals().find((d) => d.id == this.id()));

  // deal = signal<Deal>(MOCK_DEALS[0]);
  selectedDeal = signal<Deal | undefined>(undefined);

  // // "Constructor" effect - always runs, Async, Auto-Tracks signals, untracks on destroy
  _dealEffect = effect((onCleanup) => {
    const id = this.id(); // track

    console.log('request ' + id);

    const handle = setTimeout(
      () => {
        console.log('response ' + id);
        const deal = MOCK_DEALS.find((d) => d.id == id);
        this.selectedDeal.set(deal);
      },
      1000 + Math.random() * 2000,
    );

    onCleanup(() => clearTimeout(handle)); // cancel prev effect before next
  });

  constructor() {}

  protected readonly filterText = signal('');
  protected readonly editMode = signal(false);

  protected readonly dealsResource = resource({
    defaultValue: [],
    params: () => this.filterText(),
    loader: ({ params }) => this.dealsApi.searchDeals(params),
  });

  // protected readonly selectedDeal = computed(() =>
  //   this.dealsResource.value().find((deal) => deal.id === this.id()),
  // );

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
