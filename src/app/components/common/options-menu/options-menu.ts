import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MLOptionsComponent } from '../../machine-learning/options/options';
import { MachineLearningAPIService, LinearRegressionOptions } from '../../../services/machine-learning-api.service';
import { MLOption } from '../../../interfaces/ml-option';
import { Direction } from '../../../interfaces/direction';

@Component({
  selector: 'app-options-menu',
  imports: [FormsModule, MLOptionsComponent],
  templateUrl: './options-menu.html',
  styleUrl: './options-menu.css'
})
export class OptionsMenuComponent {
  private mlService = inject(MachineLearningAPIService);

  readonly Direction = Direction;
  isOpen = signal(false);
  selectedOption = signal<MLOption | null>(null);

  file: File | null = null;
  direction: Direction = Direction.col;
  labelIndex = 0;
  featureIndex = 1;
  initialIndex = 0;
  errorMessage = signal<string>('');

  toggle() {
    this.isOpen.update(v => !v);
  }

  onOptionSelected(option: MLOption) {
    this.selectedOption.set(option);
    this.errorMessage.set('');
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.file = input.files[0];
    }
  }

  submit() {
    this.errorMessage.set('');

    if (!this.file) {
      this.errorMessage.set('Please select a file');
      return;
    }

    if (this.labelIndex === this.featureIndex) {
      this.errorMessage.set('Label index and feature index cannot be the same');
      return;
    }

    const options: LinearRegressionOptions = {
      direction: this.direction,
      labelIndex: this.labelIndex,
      featureIndex: this.featureIndex,
      initialIndex: this.initialIndex
    };

    const option = this.selectedOption();
    if (!option) {
      this.errorMessage.set('Please select an option');
      return;
    }

    if (option.action === 'generateModel') {
      this.mlService.createLinearRegressionModel(this.file, options).subscribe({
        next: (response) => console.log('Generate LR Model Response:', response),
        error: (error) => console.error('Error:', error)
      });
    } else {
      this.mlService.extractLinearRegressionVariables(this.file, options).subscribe({
        next: (response) => console.log('Extract LR Variables Response:', response),
        error: (error) => console.error('Error:', error)
      });
    }
  }
}