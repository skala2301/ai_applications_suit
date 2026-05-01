import { Component } from '@angular/core';
import { OptionsMenuComponent } from '../../../components/common/options-menu/options-menu';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [OptionsMenuComponent],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardPage {}