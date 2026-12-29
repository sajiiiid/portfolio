import { Component, OnInit, Output, EventEmitter, inject } from '@angular/core';
import { PortfolioData } from '../../core/services/portfolio-data';
import { Project } from '../../shared/models/project.model';
import { SectionWrapper } from '../../shared/components/section-wrapper/section-wrapper';

@Component({
  imports: [SectionWrapper, ],
  selector: 'app-project-card',
  styleUrl: './project-card.css',
  templateUrl: './project-card.html',
})
export class ProjectCard implements OnInit {

  @Output() projectCards = new EventEmitter<Project>();
  
  projects: Project[] = [];
  portfolioData = inject(PortfolioData);

  ngOnInit() {
    this.projects = this.portfolioData.getProjects();
  }
}
