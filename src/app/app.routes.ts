import { Routes } from '@angular/router';
import { Projects } from './features/projects/projects';
import { Contact } from './features/contact/contact';
import { About } from './features/about/about';
import { Hero } from './features/hero/hero';

export const routes: Routes = [
    { path: '', component: Hero },
    { path: "about", component: About },
    { path: "contact", component: Contact },
    { path: "projects", component: Projects},
    { path: "**", redirectTo: ''}
];
