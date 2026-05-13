import { Component, computed, input, output, Signal, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DropDownOption, DropDownData, DropDownNumData, DropDownOptionList } from '../../../interfaces/option';

@Component({
  selector: 'app-drop-down-options',
  imports: [FormsModule],
  templateUrl: './options.html',
  styleUrl: './options.css'
})
export class DropDownOptionsComponent {
  options = input<DropDownOptionList | null>(null);
  readonly stringOptions: Signal<DropDownData[] | null> = computed(() => {
    const opts = this.options();
    const stringOptionsData: DropDownData[] | null = opts?.kind === 'string' ? opts.data as DropDownData[] : null;
    return stringOptionsData;
  });

  readonly numOptions = computed(() => {
    const opts = this.options();
    const numOptionsData: DropDownNumData[] | null = opts?.kind === 'number' ? opts.data as DropDownNumData[] : null;
    return numOptionsData;
  });
  selectedOption = signal<DropDownData | DropDownNumData | null>(null);
  optionChange = output<DropDownOption>();

  onOptionChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    const dataType = this.options()?.kind;
    let option: DropDownData | DropDownNumData | null = null;
    if(dataType === 'string'){
      const optionsData: DropDownData[] = this.options()?.data as DropDownData[]
      option = optionsData.find((o: DropDownData) => o.name === select.value) || null;
    }else if(dataType === 'number'){
      const optionsData: DropDownNumData[] = this.options()?.data as DropDownNumData[]
      option = optionsData.find((o: DropDownNumData) => o.value === Number(select.value)) || null;
    }
    
    this.selectedOption.set(option);
    if (option) {
      this.optionChange.emit({tag:this.options()?.tag ?? '',value: option});
    }
  }
}