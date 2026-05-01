import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Direction } from '../interfaces/direction';
import { LinearRegressionResponse, LinearRegressionDataResponse } from '../interfaces/linear-regression.model';

export interface LinearRegressionOptions {
  direction?: Direction;
  labelIndex?: number;
  featureIndex?: number;
  initialIndex?: number;
}

@Injectable({
  providedIn: 'root'
})
export class MachineLearningAPIService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3333';

  createLinearRegressionModel(file: File, options?: LinearRegressionOptions): Observable<LinearRegressionResponse> {
    const formData = this.buildFormData(file, options);
    return this.http.post<LinearRegressionResponse>(`${this.baseUrl}/api/v1/regression/model`, formData);
  }

  extractLinearRegressionVariables(file: File, options?: LinearRegressionOptions): Observable<LinearRegressionDataResponse> {
    const formData = this.buildFormData(file, options);
    return this.http.post<LinearRegressionDataResponse>(`${this.baseUrl}/api/v1/regression/variables`, formData);
  }

  private buildFormData(file: File, options?: LinearRegressionOptions): FormData {
    const formData = new FormData();
    formData.append('file', file);
    
    if (options) {
      if (options.direction) {
        formData.append('direction', options.direction);
      }
      if (options.labelIndex !== undefined) {
        formData.append('label_index', options.labelIndex.toString());
      }
      if (options.featureIndex !== undefined) {
        formData.append('feature_index', options.featureIndex.toString());
      }
      if (options.initialIndex !== undefined) {
        formData.append('initial_index', options.initialIndex.toString());
      }
    }

    return formData;
  }

  validateOptions(options: LinearRegressionOptions): boolean {
    return options.labelIndex !== options.featureIndex;
  }
}