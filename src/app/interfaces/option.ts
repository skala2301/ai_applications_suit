import { StringToken } from "@angular/compiler";

export type MLOptionAction = 'generateModel' | 'extractVariables';
export type OptionsType = 'string' | 'number';

export interface MLOption {
  name: string;
  label: string;
  action: MLOptionAction;
}

export interface Option {
  link: string;
  label: string;
  style?: string;
  selected: boolean;
}

export interface DropDownData {
  name: string;
  label: string;
  action?: string;
  style?: string;
}

export interface DropDownNumData {
  value: number;
  label: string;
  style?: string;
}

export interface DropDownOption {
  tag: string;
  value: DropDownData | DropDownNumData;
}

export interface DropDownOptionList {
  kind: OptionsType;
  tag: string;
  data: DropDownData[] | DropDownNumData[];
}

export const ML_OPTIONS: DropDownData[] = [
  { name: 'generate_lr_model', label: 'Generate LR Model', action: 'generateModel' },
  { name: 'extract_lr_variables', label: 'Extract LR Variables', action: 'extractVariables' }
];
