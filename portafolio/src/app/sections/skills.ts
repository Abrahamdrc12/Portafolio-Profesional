import { Component } from '@angular/core';
import { SKILLS } from '../data/portfolio';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-skills',
  imports: [Icon, RevealDirective],
  template: `
    <section id="habilidades" class="section">
      <div class="container">
        <header class="section__head" reveal>
          <p class="eyebrow">Habilidades</p>
          <h2>Con qué construyo</h2>
        </header>

        <div class="skills__grid">
          @for (g of groups; track g.title; let i = $index) {
            <article class="card skill" reveal [delay]="i * 80">
              <div class="skill__head">
                <span class="card__icon"><app-icon [name]="g.icon" [size]="22" /></span>
                <h3>{{ g.title }}</h3>
              </div>
              <ul class="chips">
                @for (item of g.items; track item) {
                  <li class="chip">{{ item }}</li>
                }
              </ul>
            </article>
          }
        </div>
      </div>
    </section>
  `,
})
export class Skills {
  protected readonly groups = SKILLS;
}
