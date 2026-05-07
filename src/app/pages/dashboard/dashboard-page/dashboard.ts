import { Component, inject } from '@angular/core';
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
  //private mlService = inject(MachineLearningAPIService);
}