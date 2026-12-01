import { Component } from '@angular/core';
import { PROFILE } from './data/portfolio';
import { About } from './sections/about';
import { Contact } from './sections/contact';
import { EducationSection } from './sections/education';
import { ExperienceSection } from './sections/experience';
import { Hero } from './sections/hero';
import { Navbar } from './sections/navbar';
import { Projects } from './sections/projects';
import { Skills } from './sections/skills';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, About, ExperienceSection, Skills, Projects, EducationSection, Contact],
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-about />
      <app-experience />
      <app-skills />
      <app-projects />
      <app-education />
      <app-contact />
    </main>
    <footer class="footer">
      <div class="container">
        <p>© {{ year }} {{ name }} · Hecho con Angular</p>
      </div>
    </footer>
  `,
})
export class App {
  protected readonly year = new Date().getFullYear();
  protected readonly name = PROFILE.name;
}
