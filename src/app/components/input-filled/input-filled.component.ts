import {
  ChangeDetectionStrategy,
  Component,
  forwardRef,
  input,
  model,
  signal,
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

let nextId = 0;

/**
 * InputFilledComponent — inputFilledFull_v2
 *
 * Filled input with floating label.
 * Implements ControlValueAccessor for use with Angular Reactive Forms and
 * template-driven forms.
 *
 * Figma: https://www.figma.com/design/lvB7fKKzkC2g5NuerPxMhn/Conciliador-contable
 * Node: 2342:66512 (inputFilledFull_v2)
 */
@Component({
  selector: 'app-input-filled',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './input-filled.component.html',
  styleUrl: './input-filled.component.css',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputFilledComponent),
      multi: true,
    },
  ],
})
export class InputFilledComponent implements ControlValueAccessor {
  /** Floating label / field name shown above the input when active. */
  readonly label = input('');

  /** Placeholder shown inside the input only while focused and value is empty. */
  readonly placeholder = input('');

  /** Input type attribute (text, email, password, number…). */
  readonly type = input<string>('text');

  /** When true the field is read-only (sololectura). */
  readonly readonly = input(false);

  /**
   * External control of the focus/active visual state (estado).
   * false = default / resting; true = focused visual state.
   * The component also manages focus state internally via DOM events.
   */
  readonly estado = model(false);

  /** Activates error/validation visual state. */
  readonly hasError = input(false);

  /** Message shown in the Ayuda row when hasError is true. */
  readonly errorMessage = input('');

  /** Message shown in the Ayuda row when hasError is false. */
  readonly helperText = input('');

  /** Whether to show the helper/error message area. */
  readonly showHelperText = input(false);

  /** Whether to show the character counter in the Ayuda row. */
  readonly showCounter = input(false);

  /** Maximum character count displayed in the counter. */
  readonly maxLength = input<number | null>(null);

  /** Whether to show the prefix text (e.g. "$"). */
  readonly showPrefix = input(false);

  /** Prefix label (visible only when showPrefix is true). */
  readonly prefix = input('$');

  /** Whether to show the suffix text (e.g. "kg"). */
  readonly showSuffix = input(false);

  /** Suffix label (visible only when showSuffix is true). */
  readonly suffix = input('kg');

  /**
   * External hover state (encima). Forces the hover visual without a real
   * mouseenter event — useful for design demos and Storybook-like previews.
   */
  readonly isHovered = model(false);

  // ------------------------------------------------------------------ //
  // Internal reactive state
  // ------------------------------------------------------------------ //

  protected readonly inputId = `input-filled-${++nextId}`;

  protected readonly value = signal('');
  protected readonly isFocused = signal(false);
  protected readonly isDisabled = signal(false);

  /** True when the floating label should be in its "up" / floated position. */
  protected get isLabelFloating(): boolean {
    return this.isFocused() || this.estado() || !!this.value();
  }

  /** Counter text shown in Ayuda row. */
  protected get counterText(): string {
    const max = this.maxLength();
    return max !== null ? `${this.value().length}/${max}` : '';
  }

  // ------------------------------------------------------------------ //
  // ControlValueAccessor
  // ------------------------------------------------------------------ //

  private onChange: (value: string) => void = () => {};
  private onTouched: () => void = () => {};

  writeValue(value: string): void {
    this.value.set(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled.set(isDisabled);
  }

  // ------------------------------------------------------------------ //
  // Event handlers
  // ------------------------------------------------------------------ //

  protected onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value.set(input.value);
    this.onChange(input.value);
  }

  protected onFocus(): void {
    this.isFocused.set(true);
    this.estado.set(true);
  }

  protected onBlur(): void {
    this.isFocused.set(false);
    this.estado.set(false);
    this.onTouched();
  }

  protected onMouseEnter(): void {
    if (!this.isDisabled()) this.isHovered.set(true);
  }

  protected onMouseLeave(): void {
    this.isHovered.set(false);
  }
}
