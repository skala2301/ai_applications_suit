import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Option } from '../../../interfaces/option';

@Component({
  selector: 'app-option',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './option.html',
  styleUrl: './option.css'
})
export class OptionComponent {
  option = input.required<Option>();
}