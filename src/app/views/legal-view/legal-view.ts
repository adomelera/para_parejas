import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { LEGAL_DATA, LegalPage, LegalPageId } from '../../data/legal-data';
import { AnalyticsService, ConsentValue } from '../../services/analytics.service';

@Component({
  selector: 'app-legal-view',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (page(); as content) {
      <div class="max-w-2xl mx-auto px-4 sm:px-6 py-8 sm:py-10 flex flex-col gap-6 pb-28">
        <header class="flex flex-col gap-2">
          <span class="text-xs uppercase tracking-widest font-semibold text-secondary">Información legal</span>
          <h1 class="font-editorial text-3xl sm:text-4xl text-neutral-dark font-medium leading-tight">
            {{ content.title }}
          </h1>
          <p class="text-xs text-neutral-subtle">Última actualización: {{ content.updated }}</p>
          @if (content.intro) {
            <p class="text-sm sm:text-base text-neutral-muted leading-relaxed pt-1">{{ content.intro }}</p>
          }
        </header>

        @if (id() === 'cookies') {
          <section class="bg-white border border-neutral/8 rounded-2xl p-5 flex flex-col gap-3">
            <h2 class="font-editorial text-xl text-neutral-dark font-medium">Tu decisión actual</h2>
            <p class="text-sm text-neutral-muted">
              Estado:
              <strong class="text-neutral-dark">{{ consentLabel() }}</strong>
            </p>
            <div class="flex flex-col sm:flex-row gap-2">
              <button
                type="button"
                (click)="accept()"
                class="px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors cursor-pointer"
              >
                Aceptar analíticas
              </button>
              <button
                type="button"
                (click)="reject()"
                class="px-4 py-2.5 rounded-xl border border-neutral/15 text-neutral-dark text-sm font-semibold hover:bg-surface-variant transition-colors cursor-pointer"
              >
                Rechazar analíticas
              </button>
            </div>
          </section>
        }

        @for (section of content.sections; track section.heading) {
          <section class="flex flex-col gap-2">
            <h2 class="font-editorial text-xl text-neutral-dark font-medium">{{ section.heading }}</h2>
            @for (paragraph of section.paragraphs; track paragraph) {
              <p class="text-sm text-neutral-muted leading-relaxed">{{ paragraph }}</p>
            }
            @if (section.bullets?.length) {
              <ul class="flex flex-col gap-1.5 pl-4 list-disc text-sm text-neutral-muted leading-relaxed">
                @for (bullet of section.bullets; track bullet) {
                  <li>{{ bullet }}</li>
                }
              </ul>
            }
          </section>
        }

        <p class="text-xs text-neutral-subtle pt-2 border-t border-neutral/8">
          Si tienes cualquier duda sobre este texto, escribe a
          <a href="mailto:melera.ado@gmail.com" class="text-secondary underline underline-offset-2">melera.ado&#64;gmail.com</a>.
        </p>
      </div>
    }
  `
})
export class LegalViewComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly analytics = inject(AnalyticsService);

  readonly id = signal<LegalPageId>('aviso-legal');
  readonly page = signal<LegalPage | undefined>(LEGAL_DATA['aviso-legal']);
  readonly consent = signal<ConsentValue | null>(null);

  constructor() {
    this.route.data.subscribe((data) => {
      const id = (data['legal'] as LegalPageId) ?? 'aviso-legal';
      this.id.set(id);
      this.page.set(LEGAL_DATA[id]);
    });

    if (isPlatformBrowser(this.platformId)) {
      this.consent.set(this.analytics.consent());
    }
  }

  consentLabel(): string {
    const value = this.consent();
    if (value === 'granted') return 'analíticas aceptadas';
    if (value === 'denied') return 'solo cookies necesarias';
    return 'sin decidir';
  }

  accept(): void {
    this.analytics.grant();
    this.consent.set('granted');
  }

  reject(): void {
    this.analytics.deny();
    this.consent.set('denied');
  }
}
