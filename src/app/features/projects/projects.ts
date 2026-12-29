import { Component, OnInit, inject } from '@angular/core';
import { PortfolioData } from '../../core/services/portfolio-data';
import { SectionWrapper } from '../../shared/components/section-wrapper/section-wrapper';
import { Project } from '../../shared/models/project.model';
import { ProjectCard } from '../project-card/project-card';

@Component({
  imports: [ SectionWrapper, ProjectCard ],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects implements OnInit {

  portfolioData = inject(PortfolioData);
  projects: Project[] = [];

  ngOnInit() {
    this.projects = this.portfolioData.getProjects();
  }
}