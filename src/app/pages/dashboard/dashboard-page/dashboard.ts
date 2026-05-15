import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { OptionsMenuComponent } from '@components/common/options-menu/options-menu';
import { MachineLearningAPIService } from '@services/machine-learning-api.service';
import { OptionsMenuOutput } from '@components/common/options-menu/options-menu'
import { LinearRegressionOptions, LinearRegressionDataResponse } from '@interfaces/linear-regression.model';
import { tap } from 'rxjs';



@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [OptionsMenuComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardPage {
  private mlService = inject(MachineLearningAPIService);
  protected canvas = viewChild<ElementRef<HTMLCanvasElement>>('myCanvas');
  dataset = signal<LinearRegressionDataResponse>({
    feature_name: '',
    label_name: '',
    data: []
  });
  errorMessage = signal<string>('');

  onSubmit(data: OptionsMenuOutput) {
    this.errorMessage.set('');
    const file: File = data?.file;
    const options: LinearRegressionOptions = data.options;
    const optionType = data.optionType;
    if(!file){
      this.errorMessage.set('File has not been uploaded.');
      return;
    }
    if(options?.featureIndex === options?.labelIndex){
      this.errorMessage.set('Features and Labels Indexes should be diferent.');
      return;
    }
    if(!optionType){
      this.errorMessage.set('Select An option Type.');
      return;
    }

    this.mlService.extractLinearRegressionVariables(file,options).pipe(
      tap(d => {
        this.dataset.set(
          {
            feature_name: d.feature_name, 
            label_name: d.label_name, 
            data: d.data
          }
        )
      })
    ).subscribe();
  }

  drawOnCanvas(){
    const cx = this.canvas()?.nativeElement.getContext('2d');
    
  }
}