import { Component } from '@angular/core';
import { EXPERIENCE } from '../data/portfolio';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-experience',
  imports: [RevealDirective],
  template: `
    <section id="experiencia" class="section section--alt">
      <div class="container">
        <header class="section__head" reveal>
          <p class="eyebrow">Experiencia</p>
          <h2>Dónde he trabajado</h2>
        </header>

        <ol class="timeline">
          @for (job of jobs; track $index) {
            <li class="timeline__item" reveal>
              <span class="timeline__dot"></span>
              <div class="timeline__meta">
                <strong>{{ job.company }}</strong>
                <span>{{ job.place }}</span>
                <span class="pill">{{ job.period }}</span>
              </div>
              <div class="card timeline__body">
                <h3>{{ job.role }}</h3>
                <ul>
                  @for (b of job.bullets; track $index) {
                    <li>{{ b }}</li>
                  }
                </ul>
              </div>
            </li>
          }
        </ol>
      </div>
    </section>
  `,
})
export class ExperienceSection {
  protected readonly jobs = EXPERIENCE;
}
