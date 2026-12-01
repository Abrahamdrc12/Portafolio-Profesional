import { Component } from '@angular/core';
import { PROFILE } from '../data/portfolio';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-hero',
  imports: [Icon, RevealDirective],
  template: `
    <section id="inicio" class="hero">
      <div class="container hero__grid">
        <div class="hero__text" reveal>
          <p class="eyebrow">Hola, soy</p>
          <h1>{{ profile.name }}</h1>
          <p class="hero__role">{{ profile.role }}</p>
          <p class="hero__lead">{{ profile.headline }}</p>

          <div class="hero__cta">
            <a class="btn btn--primary" href="#contacto">
              Hablemos <app-icon name="arrow" [size]="18" />
            </a>
            <a class="btn btn--ghost" [href]="profile.cv" download="Abraham-Rodriguez-CV.pdf">
              <app-icon name="download" [size]="18" /> Descargar CV
            </a>
          </div>

          <ul class="socials" aria-label="Redes y contacto">
            <li>
              <a [href]="profile.github" target="_blank" rel="noopener" aria-label="GitHub"><app-icon name="github" /></a>
            </li>
            <li>
              <a [href]="'mailto:' + profile.email" aria-label="Correo"><app-icon name="mail" /></a>
            </li>
            <li>
              <a [href]="profile.whatsapp" target="_blank" rel="noopener" aria-label="WhatsApp"><app-icon name="chat" /></a>
            </li>
          </ul>
        </div>

        <div class="hero__photo" reveal [delay]="150">
          <div class="photo-ring">
            <img [src]="profile.photo" [alt]="'Foto de ' + profile.shortName" width="260" height="260" />
          </div>
          <div class="chip-float chip-float--a">Angular</div>
          <div class="chip-float chip-float--b">PostgreSQL</div>
          <div class="chip-float chip-float--c">Ciberseguridad</div>
          <div class="chip-float chip-float--d">MYSQL</div>
          <div class="chip-float chip-float--e">JavaScript</div>
          <div class="chip-float chip-float--f">Laravel</div>
          <div class="chip-float chip-float--g">Java</div>
        </div>
      </div>
    </section>
  `,
})
export class Hero {
  protected readonly profile = PROFILE;
}
