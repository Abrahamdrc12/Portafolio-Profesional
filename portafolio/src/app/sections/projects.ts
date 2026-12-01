import { Component } from '@angular/core';
import { PROJECTS } from '../data/portfolio';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-projects',
  imports: [Icon, RevealDirective],
  template: `
    <section id="proyectos" class="section section--alt">
      <div class="container">
        <header class="section__head" reveal>
          <p class="eyebrow">Proyectos</p>
          <h2>Lo que he construido</h2>
        </header>

        <div class="projects__grid">
          @for (p of projects; track p.name; let i = $index) {
            <article class="card project" reveal [delay]="i * 100">
              <h3>{{ p.name }}</h3>
              <p>{{ p.description }}</p>
              <ul class="chips">
                @for (t of p.tags; track t) {
                  <li class="chip">{{ t }}</li>
                }
              </ul>
              @if (p.link) {
                <a class="link" [href]="p.link" target="_blank" rel="noopener">
                  {{ p.linkLabel ?? 'Ver proyecto' }} <app-icon name="external" [size]="16" />
                </a>
              }
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class Projects {
  protected readonly projects = PROJECTS;
}
