import { Component, signal } from '@angular/core';
import { Option } from '@interfaces/option';
import { OptionComponent } from '@components/common/option/option';

@Component({
  selector: 'app-lateral-menu',
  imports: [OptionComponent],
  templateUrl: './lateral-menu.html',
  styleUrl: './lateral-menu.css'
})
export class LateralMenuComponent {
  isOpen = false;

  private defaultOptions: Option[] = [
    { link: '/', label: 'Home', selected: true },
    { link: '/dashboard', label: 'Dashboard', selected: false }
  ];

  options = signal<Option[]>([...this.defaultOptions]);

  selectOption(link: string) {
    this.options.update(opts =>
      opts.map(opt => ({
        ...opt,
        selected: opt.link === link
      }))
    );
    if (window.innerWidth < 1024) {
      this.isOpen = false;
    }
  }

  toggleMenu() {
    this.isOpen = !this.isOpen;
  }
}