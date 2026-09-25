import {
  Component,
  InjectionToken,
  input,
  linkedSignal,
  output,
  Provider,
  signal,
  viewChild,
} from '@angular/core';
import {
  MatCard,
  MatCardHeader,
  MatCardTitle,
  MatCardContent,
  MatCardActions,
} from '@angular/material/card';
import {
  MatFormField,
  MatLabel,
  MatHint,
  MatError,
  MAT_FORM_FIELD_DEFAULT_OPTIONS,
  MatFormFieldDefaultOptions,
  MatFormFieldAppearance,
} from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelect, MatOption } from '@angular/material/select';
import { MatCheckbox } from '@angular/material/checkbox';
import { MatButton } from '@angular/material/button';
import { Deal, DealDraft, DealStage } from '../../models/deal.model';
import { ControlContainer, FormsModule, NgForm, NgModel } from '@angular/forms';
import { ErrorStateMatcher, ShowOnDirtyErrorStateMatcher } from '@angular/material/core';
import { provideFormsConfiguration } from '@core/providers';

// Static option list — no domain source for the full stage set yet.
const STAGES: readonly DealStage[] = [
  'new',
  'proposal',
  'negotiation',
  'closed-won',
  'closed-lost',
];

export interface IMayHaveUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

export const IMayHaveUnsavedChanges = new InjectionToken<IMayHaveUnsavedChanges>(
  'IMayHaveUnsavedChanges',
  // { factory: () => ({ hasUnsavedChanges: () => false }) },
);

@Component({
  imports: [
    FormsModule,
    MatCard,
    MatCardHeader,
    MatCardTitle,
    MatCardContent,
    MatCardActions,
    MatFormField,
    MatLabel,
    MatInput,
    MatSelect,
    MatOption,
    MatCheckbox,
    MatButton,
    MatHint,
    MatError,
  ],
  selector: 'app-deal-edit-form',
  styles: ``,
  template: `
    <form #formRef>
      <mat-card>
        <mat-card-header>
          <mat-card-title>Edit Deal</mat-card-title>
        </mat-card-header>

        <mat-card-content class="grid! grid-cols-1 items-start gap-4 md:grid-cols-2">
          <mat-form-field subscriptSizing="dynamic">
            <mat-label>Title</mat-label>
            <input matInput placeholder="Deal title" [ngModel]="draft().title" name="title" />
          </mat-form-field>

          <mat-form-field subscriptSizing="dynamic">
            <mat-label>Value ($)</mat-label>
            <input matInput type="number" placeholder="0.00" [ngModel]="dealValue" />
          </mat-form-field>

          <mat-form-field subscriptSizing="dynamic">
            <mat-label>Stage</mat-label>
            <mat-select>
              @for (stage of stages; track stage) {
                <mat-option [value]="stage">{{ stage }}</mat-option>
              }
            </mat-select>
          </mat-form-field>

          <mat-form-field subscriptSizing="dynamic">
            <mat-label>Contact</mat-label>
            <input matInput placeholder="Contact name" />
          </mat-form-field>

          <mat-form-field appearance="fill" subscriptSizing="dynamic">
            <mat-label>Description</mat-label>
            <textarea
              matInput
              rows="4"
              placeholder="Add a description"
              [ngModel]="draft().description"
              minlength="3"
              name="description"
              #modelRef="ngModel"
            ></textarea>
            <mat-error>Too short</mat-error>
            <mat-hint> {{ modelRef.value?.length }}/ 100</mat-hint>
          </mat-form-field>

          <mat-checkbox class="mt-2">Public deal</mat-checkbox>
        </mat-card-content>

        <mat-card-actions align="end" class="mt-4">
          <button matButton="outlined" (click)="cancelled.emit()">Cancel</button>
          <button matButton="filled" (click)="onSave()">Save</button>
        </mat-card-actions>
      </mat-card>
    </form>
  `,
  providers: [
    {
      provide: IMayHaveUnsavedChanges,
      useExisting: DealEditForm,
    },
    provideFormsConfiguration('outline'),
  ],
}) /* extends BaseWszystkoForm */
/* There is no spoon */
export class DealEditForm implements IMayHaveUnsavedChanges {
  readonly deal = input<Deal | undefined>();

  readonly save = output<Deal>();
  readonly cancelled = output<void>();

  // linkedSignal -  Writable Computed - signal thats resets on inputs changes
  // draft = linkedSignal<Deal | undefined>(this.deal);

  modelRef = viewChild<NgModel>('modelRef');
  // formRef = viewChild<NgForm>('formRef');

  // formRef = viewChild(NgForm);
  formRef = viewChild(ControlContainer);

  hasUnsavedChanges() {
    return !!this.formRef()?.dirty;
  }

  draft = linkedSignal<Deal>(() => (this.deal() ? { ...this.deal()! } : { ...DealDraft }));

  onSave() {
    this.formRef()?.valid;
    this.save.emit(this.draft());
  }

  constructor() {
    // this.draft.set
    // this.draft.update
  }

  dealValue = signal('');

  protected readonly stages = STAGES;
}
