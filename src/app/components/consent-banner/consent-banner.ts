import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AnalyticsService } from '../../services/analytics.service';

@Component({
  selector: 'app-consent-banner',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink],
  template: `
    @if (visible()) {
      <div
        class="fixed inset-x-0 bottom-[calc(5rem+env(safe-area-inset-bottom))] sm:bottom-4 z-[60] px-3 sm:px-4 pointer-events-none"
        role="dialog"
        aria-live="polite"
        aria-label="Aviso de cookies"
      >
        <div
          class="pointer-events-auto max-w-2xl mx-auto bg-white border border-neutral/10 rounded-2xl shadow-[0_12px_40px_rgba(44,45,42,0.16)] p-4 sm:p-5 flex flex-col gap-3"
        >
          <p class="text-xs sm:text-sm text-neutral-muted leading-relaxed">
            Uso una cookie propia para recordar tu elección. Si aceptas, Google Analytics puede
            guardar cookies para saber qué páginas ayudan a más parejas. Si no aceptas, la medición
            sigue siendo anónima y sin cookies.
            <a
              routerLink="/cookies"
              class="text-secondary underline underline-offset-2 decoration-secondary/40 hover:decoration-secondary font-medium"
              >Más información</a
            >.
          </p>
          <div class="flex flex-col sm:flex-row gap-2 sm:justify-end">
            <button
              type="button"
              (click)="reject()"
              class="px-4 py-2.5 rounded-xl border border-neutral/15 text-neutral-dark text-xs sm:text-sm font-semibold hover:bg-surface-variant transition-colors cursor-pointer"
            >
              Solo las necesarias
            </button>
            <button
              type="button"
              (click)="accept()"
              class="px-4 py-2.5 rounded-xl bg-primary text-white text-xs sm:text-sm font-semibold hover:bg-primary-hover transition-colors cursor-pointer"
            >
              Aceptar analíticas
            </button>
          </div>
        </div>
      </div>
    }
  `
})
export class ConsentBannerComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly analytics = inject(AnalyticsService);

  readonly visible = signal(true);

  constructor() {
    // Al prerenderizar no hay almacenamiento: el aviso se muestra en el HTML
    // y, al hidratar, se oculta si ya había una decisión guardada.
    if (isPlatformBrowser(this.platformId)) {
      this.visible.set(this.analytics.consent() === null);
    }
  }

  accept(): void {
    this.analytics.grant();
    this.visible.set(false);
  }

  reject(): void {
    this.analytics.deny();
    this.visible.set(false);
  }
}
