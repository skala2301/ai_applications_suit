export type MLOptionAction = 'generateModel' | 'extractVariables';

export interface MLOption {
  name: string;
  label: string;
  action: MLOptionAction;
}

export const ML_OPTIONS: MLOption[] = [
  { name: 'generate_lr_model', label: 'Generate LR Model', action: 'generateModel' },
  { name: 'extract_lr_variables', label: 'Extract LR Variables', action: 'extractVariables' }
];