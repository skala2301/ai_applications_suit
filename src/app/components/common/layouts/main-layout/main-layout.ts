import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LateralMenuComponent } from '../../lateral-menu/lateral-menu';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, LateralMenuComponent],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css'
})
export class MainLayoutComponent {}