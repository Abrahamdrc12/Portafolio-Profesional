import { Component } from '@angular/core';
import { PROFILE } from '../data/portfolio';
import { Icon } from '../shared/icon';
import { RevealDirective } from '../shared/reveal.directive';

@Component({
  selector: 'app-contact',
  imports: [Icon, RevealDirective],
  template: `
    <section id="contacto" class="section section--alt">
      <div class="container">
        <div class="contact" reveal>
          <p class="eyebrow">Contacto</p>
          <h2>¿Trabajamos juntos?</h2>
          <p class="contact__lead">
            Estoy abierto a nuevas oportunidades y proyectos. Escríbeme y te respondo lo antes posible.
          </p>

          <div class="contact__grid">
            <a class="card card--row card--link" [href]="'mailto:' + profile.email">
              <span class="card__icon"><app-icon name="mail" [size]="22" /></span>
              <div>
                <small>Correo</small>
                <strong>{{ profile.email }}</strong>
              </div>
            </a>
            <a class="card card--row card--link" [href]="profile.whatsapp" target="_blank" rel="noopener">
              <span class="card__icon"><app-icon name="phone" [size]="22" /></span>
              <div>
                <small>WhatsApp</small>
                <strong>{{ profile.phone }}</strong>
              </div>
            </a>
            <a class="card card--row card--link" [href]="profile.github" target="_blank" rel="noopener">
              <span class="card__icon"><app-icon name="github" [size]="22" /></span>
              <div>
                <small>GitHub</small>
                <strong>Abrahamdrc12</strong>
              </div>
            </a>
            <div class="card card--row">
              <span class="card__icon"><app-icon name="pin" [size]="22" /></span>
              <div>
                <small>Ubicación</small>
                <strong>{{ profile.location }}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,
})
export class Contact {
  protected readonly profile = PROFILE;
}
