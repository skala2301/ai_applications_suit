import { Component, viewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LateralMenuComponent } from '@components/common/lateral-menu/lateral-menu';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, LateralMenuComponent],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.css'
})
export class MainLayoutComponent {
  lateralMenu = viewChild(LateralMenuComponent);

  toggleMenu() {
    this.lateralMenu()?.toggleMenu();
  }
}