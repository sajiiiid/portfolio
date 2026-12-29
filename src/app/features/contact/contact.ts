import { Component } from '@angular/core';
import { SectionWrapper } from '../../shared/components/section-wrapper/section-wrapper';

@Component({
  imports: [ SectionWrapper, ],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  protected email: string = "elhaddadysajid@gmail.com";
  protected linkedIn: string = "sajidelhaddady"
  protected phone: string = "06 10 30 27 98"
}
