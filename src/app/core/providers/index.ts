import { Provider } from '@angular/core';
import { ErrorStateMatcher, ShowOnDirtyErrorStateMatcher } from '@angular/material/core';
import {
  MatFormFieldAppearance,
  MAT_FORM_FIELD_DEFAULT_OPTIONS,
  MatFormFieldDefaultOptions,
} from '@angular/material/form-field';


/**
 * Provides shared Angular Material form-field configuration and validation
 * error-state behavior.
 *
 * @param appearance The default appearance for Material form fields.
 * @returns Providers for the form-field defaults and error-state matcher.
 *
 * @example
 * ```ts
 * providers: [provideFormsConfiguration()]
 * ```
 *
 * @example
 * ```ts
 * providers: [provideFormsConfiguration('fill')]
 * ```
 */
export function provideFormsConfiguration(
  appearance: MatFormFieldAppearance = 'outline',
): Provider {
  return [
    {
      provide: MAT_FORM_FIELD_DEFAULT_OPTIONS,
      useValue: {
        appearance,
      } satisfies MatFormFieldDefaultOptions,
    },
    { provide: ErrorStateMatcher, useClass: ShowOnDirtyErrorStateMatcher },
  ];
}
