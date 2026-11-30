import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-site-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    <footer class="px-4 sm:px-6 py-8 max-w-2xl mx-auto w-full flex flex-col gap-4 text-center text-neutral-subtle">
      <nav class="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs" aria-label="Información legal">
        <a routerLink="/aviso-legal" class="hover:text-secondary transition-colors">Aviso legal</a>
        <a routerLink="/privacidad" class="hover:text-secondary transition-colors">Privacidad</a>
        <a routerLink="/cookies" class="hover:text-secondary transition-colors">Cookies</a>
        <a [href]="'mailto:' + email" class="hover:text-secondary transition-colors">Contacto</a>
      </nav>
      <p class="text-[11px] leading-relaxed">
        © Tantra para Parejas Barcelona · Ado Melera · Barcelona / Molins de Rei
      </p>
    </footer>
  `
})
export class SiteFooterComponent {
  readonly email = 'melera.ado@gmail.com';
}
