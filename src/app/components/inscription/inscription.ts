import { Component, input } from '@angular/core';

@Component({
  selector: 'app-inscription',
  imports: [],
  templateUrl: './inscription.html',
  styleUrl: './inscription.css',
})
export class Inscription {
  readonly id = input<string>();
}
