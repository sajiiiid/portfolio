import { Component } from '@angular/core';
import { SectionWrapper } from '../../shared/components/section-wrapper/section-wrapper';

@Component({
  imports: [ SectionWrapper, ],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {}
