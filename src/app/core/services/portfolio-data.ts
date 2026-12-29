import { Injectable } from '@angular/core';
import { Project } from '../../shared/models/project.model';

@Injectable({ providedIn: 'root' })
export class PortfolioData {
    getProjects(): Project[] {
       return [
         {
          id: 1,
           title: 'Portfolio',
           description: 'My Angular portfolio',
           status: 'in-progress',
           technologies: ['Angular', 'TypeScript', 'CSS'],
           githubUrl: 'https://github.com/sajiiiid/portfolio'
         },
         {
          id: 2,
          title: 'ParcInfoHospitalier',
          description: 'A hospital management system',
          status: 'completed',
          technologies: ['Vue.js', 'TypeScript', 'Laravel', 'PHP', 'MySQL'],
          githubUrl: 'https://github.com/sajiiiid/parcInfoHospitalier'
         },
         {
          id: 3,
          title: 'website security scanner',
          description: 'A DevSecOps tool to scan websites for security vulnerabilities',
          status: 'archived',
          technologies: ['bash', 'npm', 'bat-core', 'docker', 'CI/CD'],
          githubUrl: 'https://github.com/sajiiiid/website-security-scanner'
         },
       ];
    }
}
