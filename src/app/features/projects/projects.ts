import { Component, OnInit, inject } from '@angular/core';
import { PortfolioData } from '../../core/services/portfolio-data';
import { SectionWrapper } from '../../shared/components/section-wrapper/section-wrapper';
import { Project } from '../../shared/models/project.model';

@Component({
  imports: [ SectionWrapper, ],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects implements OnInit {

  projects: Project[] = [];
  portfolioData = inject(PortfolioData);

  ngOnInit() {
    this.projects = this.portfolioData.getProjects();
  }
}