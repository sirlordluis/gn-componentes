import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { InputFilledComponent } from './components/input-filled/input-filled.component';

@Component({
  selector: 'app-root',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, InputFilledComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  /** activo — empty, resting */
  protected readonly controlActivo = new FormControl('');

  /** encima — hover visual forced externally */
  protected readonly controlEncima = new FormControl('');

  /** foco — focused visual forced externally */
  protected readonly controlFoco = new FormControl('');

  /** sololectura — pre-filled, read-only */
  protected readonly controlSololectura = new FormControl('Texto de posición');

  /** deshabilitado */
  protected readonly controlDeshabilitado = new FormControl({
    value: 'Texto de posición',
    disabled: true,
  });

  /** validación / error */
  protected readonly controlValidacion = new FormControl('Texto de posición');
}
