import { Component, computed, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-avatar',
  host: { class: 'inline-block' },
  styles: ``,
  template: `
    @if (avatarUrl()) {
      <img
        [src]="avatarUrl()"
        [alt]="fullName()"
        width="48"
        height="48"
        class="h-12 w-12 rounded-full object-cover"
      />
    } @else {
      <span
        class="flex h-12 w-12 items-center justify-center rounded-full bg-surface-container-high text-title-medium text-on-surface-variant"
        role="img"
        [attr.aria-label]="fullName()"
      >
        {{ initials() }}
      </span>
    }
  `,
})
export class Avatar {
  readonly avatarUrl = input<string>();
  readonly firstName = input.required<string>();
  readonly lastName = input.required<string>();

  protected readonly fullName = computed(() => `${this.firstName()} ${this.lastName()}`);
  protected readonly initials = computed(() =>
    `${this.firstName().charAt(0)}${this.lastName().charAt(0)}`.toUpperCase(),
  );
}
