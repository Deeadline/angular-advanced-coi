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
  viewChild,
} from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { Router } from '@angular/router';
import { MatButton } from '@angular/material/button';
import { MatFormField, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { MatCard, MatCardContent } from '@angular/material/card';
import { DealsApi } from '../../data/deals-api';
import { MOCK_DEALS } from '../../data/mock-deals';
import { DealList } from '../../components/deal-list/deal-list';
import { DealView } from '../../components/deal-view/deal-view';
import {
  DealEditForm,
  IMayHaveUnsavedChanges,
} from '../../components/deal-edit-form/deal-edit-form';
import { Deal } from '../../models/deal.model';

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
  readonly id = input<string>('1');

  // readonly deals = signal<ReadonlyArray<Deal>>(MOCK_DEALS);
  readonly deals = signal(MOCK_DEALS);

  // deal = signal<Deal>(MOCK_DEALS[0]);
  selectedDeal = signal<Deal | undefined>(undefined);

  protected readonly filterText = signal('');
  protected readonly editMode = signal(true);

  protected readonly dealsResource = rxResource({
    defaultValue: [],
    params: () => this.filterText(), // computed
    stream: ({ params }) => this.dealsApi.searchDeals(params),
  });

  // Resouce Chain: // Country -> Region -> City

  protected readonly dealResource = resource({
    params: () => this.id(),
    loader: async ({ params: id }) => this.dealsResource.value().find((deal) => deal.id === id),
    // equal: (a,b) => a.id == b.id
  });

  saveDeal(deal: Deal) {
    this.deals.update((deals) => deals.map((d) => (d.id == deal.id ? deal : d)));
  }

  createDeal(draft: Omit<Deal, 'id'>) {
    const deal: Deal = { id: crypto.randomUUID(), ...draft };

    this.deals.update((deals) => [...deals, deal]); // same reference - noop
  }

  protected onFilterInput(value: string): void {
    this.filterText.set(value);
  }

  // editorRef = viewChild(DealEditForm)

  // Capability / Role
  editorRef = viewChild(IMayHaveUnsavedChanges);
  // dirtyChildren = injectChildrenWithUnsavedChanges()

  protected selectDeal(id: string): void {
    if (this.editorRef()?.hasUnsavedChanges()) return;

    // this.editMode.set(false);
    this.router.navigate(['/deals', id]);
  }

  protected startEdit(): void {
    this.editMode.set(true);
  }

  protected startNewDeal(): void {
    this.editMode.set(true);
  }

  protected cancelEdit(): void {
    this.editMode.set(false);
  }
}
