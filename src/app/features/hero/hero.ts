import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SectionWrapper } from '../../shared/components/section-wrapper/section-wrapper';

@Component({
  imports: [SectionWrapper, FormsModule],
  selector: 'app-hero',
  styleUrl: './hero.css',
  templateUrl: './hero.html',
})
export class Hero {
  name = 'Sajid ELHADDADY';
  tagline = 'Backend Developer';
  profileImageUrl = 'profile.jpg';
  available = true;
  visitorName = '';

  toggles() {
    this.available = !this.available;
  }
}
