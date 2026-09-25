import { Component, input, linkedSignal, output, signal } from '@angular/core';
import { MatFormField, MatLabel, MatPrefix } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatIcon } from '@angular/material/icon';
import { MatButton } from '@angular/material/button';
import { MatSelect } from '@angular/material/select';
import { MatOption } from '@angular/material/core';

@Component({
  imports: [MatFormField, MatLabel, MatPrefix, MatInput, MatIcon, MatButton, MatSelect, MatOption],
  selector: 'app-contact-search-form',
  styles: ``,
  templateUrl: './contact-search-form.html',
})
export class ContactSearchForm {
  readonly initialQuery = input('');
  readonly searchSubmit = output<string>();

  // Resets to match initialQuery whenever the parent's URL-bound value changes.
  protected readonly query = linkedSignal(() => this.initialQuery() ?? '');
  protected readonly advancedOpen = signal(false);

  // 🚧 Placeholder — dynamic filter fields are display-only for now, not wired to real filtering.
  protected readonly advancedFields = ['firstName', 'lastName', 'phone', 'notes', 'createdAt'] as const;

  protected onQueryInput(value: string): void {
    this.query.set(value);
  }

  protected toggleAdvanced(): void {
    this.advancedOpen.update((open) => !open);
  }

  protected emitSearch(): void {
    this.searchSubmit.emit(this.query());
  }
}
