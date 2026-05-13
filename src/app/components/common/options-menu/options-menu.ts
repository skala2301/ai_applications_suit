import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DropDownOptionsComponent } from '../../machine-learning/options/options';
import { MachineLearningAPIService, LinearRegressionOptions } from '../../../services/machine-learning-api.service';
import { Direction } from '../../../interfaces/direction';
import { DropDownOption, ML_OPTIONS, DropDownData, DropDownNumData, DropDownOptionList } from '../../../interfaces/option'



@Component({
  selector: 'app-options-menu',
  imports: [ReactiveFormsModule, DropDownOptionsComponent],
  templateUrl: './options-menu.html',
  styleUrl: './options-menu.css'
})
export class OptionsMenuComponent {
  private mlService = inject(MachineLearningAPIService);
  readonly Direction = Direction;
  mlOptions: DropDownOptionList = {
    kind: 'string',
    tag: 'selectedOption',
    data: ML_OPTIONS
  };
  directionOptions: DropDownOptionList  = {
    kind: 'string',
    tag: 'direction',
    data:[
      { name: Direction.col, label: 'Column'},
      { name: Direction.row, label: 'Row'}
  ]};
  labelIndexOptions: DropDownOptionList = {
    kind: 'number',
    tag: 'direction',
    data:[
      { value: 0, label: '0'},
      { value: 1, label: '1'}
  ]};
  featureIndexOptions: DropDownOptionList = {
    kind: 'number',
    tag: 'direction',
    data:[
      { value: 0, label: '0'},
      { value: 1, label: '1'}
  ]};
  formBuilder = inject(FormBuilder);

  isOpen = signal(false);

  direction: Direction = Direction.col;
  errorMessage = signal<string>('');

  mlForm = this.formBuilder.group({
    selectedOption: this.formBuilder.control<DropDownData | null>(null, Validators.required),
    direction: this.formBuilder.control<DropDownData | null>(null, Validators.required),
    file: this.formBuilder.control<File | null>(null, Validators.required),
    labelIndex: this.formBuilder.control<DropDownNumData | null>(null, Validators.required),
    featureIndex: this.formBuilder.control<DropDownNumData | null>(null, Validators.required),
    initialIndex: [0, Validators.required],
  });

  toggle() {
    this.isOpen.update(v => !v);
  }

  onOptionSelected(option: DropDownOption) {
    this.errorMessage.set('');
    this.mlForm.get(option.tag)?.setValue(option.value)
  }

  onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.mlForm.get('file')?.setValue(input.files[0]);
    }
  }

  onClick() {
    console.log("Hola.");
    console.log(this.mlForm.get('selectedOption')?.getRawValue());
    console.log(this.mlForm.get('file')?.getRawValue());
    console.log(this.mlForm.get('labelIndex')?.getRawValue());
    console.log(this.mlForm.get('featureIndex')?.getRawValue());
  }

  
}