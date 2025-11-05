import { CommonModule } from '@angular/common';
import {
  Component,
  computed,
  input,
  model,
  ViewEncapsulation,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatRadioButton, MatRadioModule } from '@angular/material/radio';

@Component({
  selector: 'app-bipolar-likert',
  imports: [MatRadioButton, MatRadioModule, FormsModule, CommonModule],
  templateUrl: './bipolar-likert.component.html',
  styleUrl: './bipolar-likert.component.scss',
  encapsulation: ViewEncapsulation.None,
})
export class BipolarLikertComponent {
  bipolarLikert = input({
    firstQuestion:
      'Cuando trabajo en equipo, prefiero centrarme en roles claramente definidos y responsabilidades estrictas, o disfruto más cuando cada miembro puede aportar ideas libremente y adaptarse según la situación?',
    options: ['1', '2', '3', '4', '5'],
    secondQuestion:
      'Al tomar decisiones importantes, tiendo a seguir procedimientos y reglas establecidas, o confío en mi intuición y en soluciones innovadoras que puedan surgir sobre la marcha?',
  });

  value = model('');

  buttonsClass = computed(() => {
    const bipolarLikert = this.bipolarLikert();
    return bipolarLikert.options.map((_, i) =>
      this.classByIndex(i, bipolarLikert.options.length),
    );
  });

  /**
   * Determina la clase de zona de un elemento dentro de una lista según su índice.
   *
   * Esta función divide la lista en tres zonas: `first`, `neutral` y `second`.
   * Las reglas son:
   * 1. Siempre existen las tres zonas, incluso con solo 3 elementos.
   * 2. `first` y `second` tienen la misma cantidad de elementos cuando es posible.
   * 3. `neutral` ocupa los elementos restantes.
   * 4. Si la longitud es >= 4, `first` y `second` tienen al menos 2 elementos cada uno.
   *
   * Ejemplos de asignación por longitud:
   * - length = 3 → ['first', 'neutral', 'second']
   * - length = 4 → ['first', 'first', 'second', 'second']
   * - length = 5 → ['first', 'first', 'neutral', 'second', 'second']
   * - length = 6 → ['first', 'first', 'neutral', 'neutral', 'second', 'second']
   * - length = 7 → ['first', 'first', 'neutral', 'neutral', 'neutral', 'second', 'second']
   * - length = 8 → ['first', 'first', 'first', 'neutral', 'neutral', 'second', 'second', 'second']
   *
   * @param {number} index - Posición del elemento (basada en cero).
   * @param {number} length - Longitud total de la lista. Debe ser mayor que 0.
   * @returns {'first' | 'neutral' | 'second'} - La clase correspondiente a la zona del elemento.
   * @throws {Error} Si `length` es menor o igual a 0.
   */
  classByIndex(index: number, length: number): 'first' | 'neutral' | 'second' {
    if (length <= 0) throw new Error('Length must be greater than 0');

    if (length === 1) return 'neutral';
    if (length === 2) return index === 0 ? 'first' : 'second';
    if (length === 3)
      return index === 1 ? 'neutral' : index === 0 ? 'first' : 'second';
    if (length === 4) return index < length / 2 ? 'first' : 'second';

    const edgeCount = Math.ceil(length * 0.33);
    const neutralEnd = length - edgeCount;

    if (index < edgeCount) return 'first';
    if (index < neutralEnd) return 'neutral';
    return 'second';
  }
}
