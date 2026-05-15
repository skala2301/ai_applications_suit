import { Direction } from '@interfaces/direction';

export interface ModelLRDataSet {
  features: number[];
  label: number;
}

export interface LinearRegressionDataResponse {
  feature_name: string;
  label_name: string;
  data: ModelLRDataSet[];
}

export interface LinearRegressionResponse {
  feature_name: string;
  label_name: string;
  bias: number;
  weight: number;
}

export interface LinearRegressionOptions {
  direction?: Direction;
  labelIndex?: number;
  featureIndex?: number;
  initialIndex?: number;
}