import { Component, inject, signal } from '@angular/core';
import { ThemeService } from '../core/theme.service';
import { PROFILE } from '../data/portfolio';
import { Icon } from '../shared/icon';

@Component({
  selector: 'app-navbar',
  imports: [Icon],
  template: `
    <header class="nav">
      <div class="container nav__inner">
        <a class="nav__brand" href="#inicio" (click)="close()">
          <span class="nav__logo">AR</span>
          <span class="nav__name">{{ profile.shortName }}</span>
        </a>

        <nav class="nav__links" [class.open]="open()" aria-label="Principal">
          @for (l of links; track l.href) {
            <a [href]="l.href" (click)="close()">{{ l.label }}</a>
          }
        </nav>

        <div class="nav__actions">
          <button
            class="icon-btn"
            type="button"
            (click)="theme.toggle()"
            [attr.aria-label]="theme.theme() === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'"
          >
            <app-icon [name]="theme.theme() === 'dark' ? 'sun' : 'moon'" />
          </button>
          <button
            class="icon-btn nav__burger"
            type="button"
            (click)="open.set(!open())"
            [attr.aria-expanded]="open()"
            aria-label="Abrir menú"
          >
            <app-icon [name]="open() ? 'close' : 'menu'" />
          </button>
        </div>
      </div>
    </header>
  `,
})
export class Navbar {
  protected readonly theme = inject(ThemeService);
  protected readonly profile = PROFILE;
  protected readonly open = signal(false);

  protected readonly links = [
    { href: '#sobre-mi', label: 'Sobre mí' },
    { href: '#experiencia', label: 'Experiencia' },
    { href: '#habilidades', label: 'Habilidades' },
    { href: '#proyectos', label: 'Proyectos' },
    { href: '#formacion', label: 'Formación' },
    { href: '#contacto', label: 'Contacto' },
  ];

  protected close(): void {
    this.open.set(false);
  }
}
