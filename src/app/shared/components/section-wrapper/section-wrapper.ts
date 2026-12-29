import { Component, Input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-section-wrapper',
  styleUrl: './section-wrapper.css',
  templateUrl: './section-wrapper.html',
})
export class SectionWrapper {
  @Input() theme: 'light' | 'dark' = 'light';
}
