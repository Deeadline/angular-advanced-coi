import { Component, input, linkedSignal, output, signal } from '@angular/core';
import { MatFormField, MatLabel, MatPrefix, MatError } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatButton, MatIconButton } from '@angular/material/button';
import { MatSelect } from '@angular/material/select';
import { MatOption } from '@angular/material/core';
import { FormField, applyEach, email, form, required } from '@angular/forms/signals';
import { ContactStatus } from '../../models/contact.model';

const ADVANCED_FILTER_FIELDS = ['firstName', 'lastName', 'phone', 'notes', 'createdAt'] as const;

export interface AdvancedFilterRow {
  readonly field: (typeof ADVANCED_FILTER_FIELDS)[number];
  readonly value: string;
}

export interface AdvancedSearchModel {
  readonly company: string;
  readonly status: ContactStatus | '';
  readonly email: string;
  readonly filters: readonly AdvancedFilterRow[];
}

function emptyAdvancedSearch(): AdvancedSearchModel {
  return { company: '', status: '', email: '', filters: [] };
}

@Component({
  imports: [
    MatFormField,
    MatLabel,
    MatPrefix,
    MatError,
    MatInput,
    MatIcon,
    MatButton,
    MatIconButton,
    MatSelect,
    MatOption,
    FormField,
  ],
  selector: 'app-contact-search-form',
  styles: ``,
  templateUrl: './contact-search-form.html',
})
export class ContactSearchForm {
  readonly initialQuery = input('');
  readonly searchSubmit = output<string>();
  readonly advancedSearchApply = output<AdvancedSearchModel>();

  // Resets to match initialQuery whenever the parent's URL-bound value changes.
  protected readonly query = linkedSignal(() => this.initialQuery() ?? '');
  protected readonly advancedOpen = signal(false);
  protected readonly advancedFields = ADVANCED_FILTER_FIELDS;

  protected readonly advancedModel = signal(emptyAdvancedSearch());
  protected readonly advancedForm = form(this.advancedModel, (schemaPath) => {
    email(schemaPath.email, { message: 'Enter a valid email address', when: ({ value }) => value().length > 0 });
    applyEach(schemaPath.filters, (row) => {
      required(row.value, { message: 'Enter a value for this filter' });
    });
  });

  protected onQueryInput(value: string): void {
    this.query.set(value);
  }

  protected toggleAdvanced(): void {
    this.advancedOpen.update((open) => !open);
  }

  protected emitSearch(): void {
    this.searchSubmit.emit(this.query());
  }

  protected addFilter(): void {
    this.advancedModel.update((model) => ({
      ...model,
      filters: [...model.filters, { field: ADVANCED_FILTER_FIELDS[0], value: '' }],
    }));
  }

  protected removeFilter(index: number): void {
    this.advancedModel.update((model) => ({
      ...model,
      filters: model.filters.filter((_, i) => i !== index),
    }));
  }

  protected clearAdvanced(): void {
    this.advancedModel.set(emptyAdvancedSearch());
  }

  // 🚧 Placeholder — backend only accepts a single `q` param today, so this emits for a future consumer.
  protected applyAdvanced(): void {
    if (this.advancedForm().invalid()) {
      this.advancedForm().markAsTouched();
      return;
    }
    this.advancedSearchApply.emit(this.advancedModel());
  }
}
