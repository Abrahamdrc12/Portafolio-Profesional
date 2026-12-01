import { Component } from '@angular/core';
import { COURSES, EDUCATION } from '../data/portfolio';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-education',
  imports: [RevealDirective],
  template: `
    <section id="formacion" class="section">
      <div class="container">
        <header class="section__head" reveal>
          <p class="eyebrow">Formación</p>
          <h2>Estudios y certificaciones</h2>
        </header>

        <div class="edu__grid">
          <div>
            <h3 class="edu__title" reveal>Educación</h3>
            @for (e of education; track e.title; let i = $index) {
              <article class="card edu" reveal [delay]="i * 100">
                <span class="pill">{{ e.period }}</span>
                <h4>{{ e.title }}</h4>
                <p>{{ e.institution }} · {{ e.place }}</p>
              </article>
            }
          </div>

          <div>
            <h3 class="edu__title" reveal>Cursos y certificaciones</h3>
            <ul class="courses">
              @for (c of courses; track c.title; let i = $index) {
                <li class="course" reveal [delay]="i * 50">
                  <div>
                    <strong>{{ c.title }}</strong>
                    <small>{{ c.issuer }}</small>
                  </div>
                  <span class="course__meta">
                    {{ c.date }}
                    @if (c.hours) {
                      · {{ c.hours }}
                    }
                  </span>
                </li>
              }
            </ul>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class EducationSection {
  protected readonly education = EDUCATION;
  protected readonly courses = COURSES;
}
