import { Component, inject, signal } from '@angular/core';
import { OptionsMenuComponent } from '../../../components/common/options-menu/options-menu';
import { MachineLearningAPIService } from '../../../services/machine-learning-api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [OptionsMenuComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardPage {
  private mlService = inject(MachineLearningAPIService);
  errorMessage = signal<string>('');

  onSubmit() {
    this.errorMessage.set('');

    //check if file exists

    //labelIndex should not be equal to featureIndex

    /* const options: LinearRegressionOptions = {
      direction: this.direction,
      labelIndex: this.labelIndex,
      featureIndex: this.featureIndex,
      initialIndex: this.initialIndex
    }; */

    //add selected options
    //confirm that options are loaded

    //process ai method
  }
}