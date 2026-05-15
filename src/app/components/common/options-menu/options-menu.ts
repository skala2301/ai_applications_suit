import { Component, inject, output, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { DropDownOptionsComponent } from '@components/machine-learning/options/options';
import { Direction } from '@interfaces/direction';
import { DropDownOption, ML_OPTIONS, DropDownData, DropDownNumData, DropDownOptionList } from '@interfaces/option'
import { LinearRegressionOptions } from '@interfaces/linear-regression.model'

export interface OptionsMenuOutput{
  file: File;
  optionType: DropDownData;
  options: LinearRegressionOptions;
}

@Component({
  selector: 'app-options-menu',
  imports: [ReactiveFormsModule, DropDownOptionsComponent],
  templateUrl: './options-menu.html',
  styleUrl: './options-menu.css'
})
export class OptionsMenuComponent {
  options = output<OptionsMenuOutput>();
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
    tag: 'labelIndex',
    data:[
      { value: 0, label: '0'},
      { value: 1, label: '1'}
  ]};
  featureIndexOptions: DropDownOptionList = {
    kind: 'number',
    tag: 'featureIndex',
    data:[
      { value: 0, label: '0'},
      { value: 1, label: '1'}
  ]};
  formBuilder = inject(FormBuilder);

  isOpen = signal(false);

  defaultDirection: DropDownData = {name: Direction.col, label: 'Column'};
  defaultFeatureIndex: DropDownNumData = this.featureIndexOptions.data[0] as DropDownNumData;
  defaultLabelIndex: DropDownNumData = this.labelIndexOptions.data[1] as DropDownNumData;
  errorMessage = signal<string>('');

  mlForm = this.formBuilder.group({
    selectedOption: this.formBuilder.control<DropDownData | null>(null, Validators.required),
    direction: this.formBuilder.control<DropDownData | null>(this.defaultDirection , Validators.required),
    file: this.formBuilder.control<File | null>(null, Validators.required),
    labelIndex: this.formBuilder.control<DropDownNumData | null>(this.defaultLabelIndex, Validators.required),
    featureIndex: this.formBuilder.control<DropDownNumData | null>(this.defaultFeatureIndex, Validators.required),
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
    const direction: DropDownData = this.mlForm.get('direction')?.getRawValue();
    const labelIndex: DropDownNumData = this.mlForm.get('labelIndex')?.getRawValue();
    const featureIndex: DropDownNumData = this.mlForm.get('featureIndex')?.getRawValue()
    const optionType: DropDownData = this.mlForm.get('selectedOption')?.getRawValue();
    const options: LinearRegressionOptions = {
      direction: direction.name as Direction,
      labelIndex: labelIndex?.value,
      featureIndex: featureIndex?.value,
      initialIndex: this.mlForm.get('initialIndex')?.getRawValue()
    }
    const file: File = this.mlForm.get('file')?.getRawValue();
    
    this.options.emit(
      {
        file: file, 
        optionType: optionType, 
        options: options
      }
    );
  }

  
}