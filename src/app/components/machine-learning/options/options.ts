import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MLOption, ML_OPTIONS } from '../../../interfaces/ml-option';

@Component({
  selector: 'app-ml-options',
  imports: [FormsModule],
  templateUrl: './options.html',
  styleUrl: './options.css'
})
export class MLOptionsComponent {
  options = ML_OPTIONS;
  selectedOption = signal<MLOption | null>(null);
  optionChange = output<MLOption>();

  onOptionChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const option = this.options.find((o: MLOption) => o.name === select.value) || null;
    this.selectedOption.set(option);
    if (option) {
      this.optionChange.emit(option);
    }
  }
}