import { Component, Input } from '@angular/core';
import { Project } from '../../shared/models/project.model';
import { SectionWrapper } from '../../shared/components/section-wrapper/section-wrapper';

@Component({
  selector: 'app-project-card',
  imports: [SectionWrapper], 
  templateUrl: './project-card.html',
  styleUrl: './project-card.css',
})
export class ProjectCard {
  @Input({ required: true }) project!: Project; 
}