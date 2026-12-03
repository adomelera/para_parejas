import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

/**
 * Propiedad GA4 «Tantra para Parejas» (cuenta 263600369).
 * El flujo web mide https://tantraparaparejas.com.
 */
export const GA_MEASUREMENT_ID = 'G-3GKN6PCWZP';

/** Clave de localStorage donde se guarda la decisión de cookies. */
export const CONSENT_STORAGE_KEY = 'tp-cookies';

export type ConsentValue = 'granted' | 'denied';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Carga Google Analytics 4 solo después de que la persona acepte las cookies
 * analíticas y registra las conversiones que interesan para Ads.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private started = false;
  private loaded = false;

  /** Decisión guardada, o null si todavía no ha elegido. */
  consent(): ConsentValue | null {
    if (!isPlatformBrowser(this.platformId)) {
      return null;
    }
    try {
      const value = localStorage.getItem(CONSENT_STORAGE_KEY);
      return value === 'granted' || value === 'denied' ? value : null;
    } catch {
      return null;
    }
  }

  /** Arranca la escucha de navegación y de clics en WhatsApp. */
  start(): void {
    if (!isPlatformBrowser(this.platformId) || this.started) {
      return;
    }
    this.started = true;

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.pageView(this.router.url));

    if (this.consent() === 'granted') {
      this.loadTag();
      // Si la navegación inicial ya ocurrió, NavigationEnd no se repite:
      // enviamos la vista de la página actual una sola vez.
      if (this.router.navigated) {
        this.pageView(this.router.url);
      }
    }

    document.addEventListener('click', (event) => {
      const target = event.target as Element | null;
      const link = target?.closest?.('a[href]');
      if (!link) {
        return;
      }
      const href = link.getAttribute('href') ?? '';
      if (href.includes('wa.me/')) {
        this.track('click_whatsapp', {
          page_path: this.router.url.split(/[?#]/)[0] || '/'
        });
      }
    });
  }

  /** La persona acepta: se guarda, se carga la etiqueta y se mide la página actual. */
  grant(): void {
    this.setConsent('granted');
    this.loadTag();
    this.pageView(this.router.url);
  }

  /** La persona rechaza o retira el consentimiento: se detiene la medición. */
  deny(): void {
    this.setConsent('denied');
    this.stopTag();
  }

  /** Borra la decisión para volver a preguntar (desde la página de cookies). */
  reset(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      localStorage.removeItem(CONSENT_STORAGE_KEY);
    } catch {
      // Sin almacenamiento disponible no hay nada que borrar.
    }
    this.stopTag();
  }

  /** Envía un evento a GA4 si hay consentimiento y la etiqueta está cargada. */
  track(name: string, params: Record<string, unknown> = {}): void {
    if (!isPlatformBrowser(this.platformId) || !this.loaded || !window.gtag) {
      return;
    }
    window.gtag('event', name, params);
  }

  private setConsent(value: ConsentValue): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
      // Modo privado sin almacenamiento: la decisión vale solo para esta página.
    }
  }

  /** Descarga la etiqueta y elimina las cookies de medición ya creadas. */
  private stopTag(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.loaded = false;
    document.getElementById('ga4-script')?.remove();

    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (name === '_ga' || name === '_gid' || name.startsWith('_ga_')) {
        document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
      }
    }
  }

  private loadTag(): void {
    if (!isPlatformBrowser(this.platformId) || this.loaded) {
      return;
    }
    this.loaded = true;

    window.dataLayer = window.dataLayer ?? [];
    window.gtag =
      window.gtag ??
      function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    window.gtag('js', new Date());
    // Sin page_view automático: lo envía pageView() en cada navegación.
    window.gtag('config', GA_MEASUREMENT_ID, { send_page_view: false });

    if (!document.getElementById('ga4-script')) {
      const script = document.createElement('script');
      script.id = 'ga4-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }
  }

  private pageView(url: string): void {
    if (!this.loaded) {
      return;
    }
    const path = url.split(/[?#]/)[0] || '/';
    this.track('page_view', {
      page_path: path,
      page_location: `${window.location.origin}${path}`,
      page_title: document.title
    });
  }
}
