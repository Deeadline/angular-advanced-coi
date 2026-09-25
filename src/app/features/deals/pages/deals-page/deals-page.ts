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

  // readonly deals = signal<ReadonlyArray<Deal>>(MOCK_DEALS);
  readonly deals = signal(MOCK_DEALS);

  // deal = signal<Deal>(MOCK_DEALS[0]);
  selectedDeal = signal<Deal | undefined>(undefined);

  protected readonly filterText = signal('');
  protected readonly editMode = signal(false);

  protected readonly dealsResource = resource({
    defaultValue: [],
    params: () => this.filterText(), // computed
    loader: ({ params }) => this.dealsApi.searchDeals(params), // effect promise
  });

  // Resouce Chain: // Country -> Region -> City

  protected readonly dealResource = resource({
    params: () => this.id(),
    loader: async ({ params: id }) => this.dealsResource.value().find((deal) => deal.id === id),
    // equal: (a,b) => a.id == b.id
  });

  saveDeal(deal: Deal) {
    // for (let i in this.deals()) {
    //   if (this.deals()[i].id == deal.id) {
    //     this.deals()[i] = deal; // mutation
    //   }
    // }

    // this.deals.set // replace

    // immutable update:
    this.deals.update((deals) => deals.map((d) => (d.id == deal.id ? deal : d)));
  }

  createDeal(draft: Omit<Deal, 'id'>) {
    const deal: Deal = { id: crypto.randomUUID(), ...draft };

    // this.deals().push(deal); // mutation

    // this.deals.set(this.deals()); // same reference - noop
    // this.deals.update((deals) => {
    //   deals.push(deal); // mutation
    //   return deals;
    // }); // same reference - noop

    this.deals.update((deals) => [...deals, deal]); // same reference - noop
  }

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
