import { Component } from '@angular/core';
import { PROFILE } from '../data/portfolio';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-about',
  imports: [Icon, RevealDirective],
  template: `
    <section id="sobre-mi" class="section">
      <div class="container">
        <header class="section__head" reveal>
          <p class="eyebrow">Sobre mí</p>
          <h2>Un poco de mi historia</h2>
        </header>

        <div class="about__grid">
          <div class="about__text" reveal>
            @for (p of profile.about; track $index) {
              <p>{{ p }}</p>
            }
            <div class="stats">
              <div class="stat">
                <strong>{{ years }}+</strong>
                <span>años en desarrollo web</span>
              </div>
              <div class="stat">
                <strong>9</strong>
                <span>cursos y certificaciones</span>
              </div>
            </div>
          </div>

          <ul class="about__cards">
            @for (h of profile.highlights; track h.label; let i = $index) {
              <li class="card card--row" reveal [delay]="i * 100">
                <span class="card__icon"><app-icon [name]="h.icon" [size]="22" /></span>
                <div>
                  <small>{{ h.label }}</small>
                  <strong>{{ h.value }}</strong>
                </div>
              </li>
            }
          </ul>
        </div>
      </div>
    </section>
  `,
})
export class About {
  protected readonly profile = PROFILE;
  protected readonly years = new Date().getFullYear() - PROFILE.startYear;
}
