import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

/**
 * Propiedad GA4 «Tantra para Parejas» (cuenta 263600369).
 * El flujo web mide https://tantraparaparejas.com.
 *
 * Se usa el flujo «Web (nuevo)» (16476916958): el flujo anterior dejó de enviar
 * datos y se creó este para descartar que el problema estuviera en el flujo.
 */
export const GA_MEASUREMENT_ID = 'G-EFM9PCGBH6';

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
 * Estados de consentimiento de Google (Consent Mode v2).
 * La publicidad queda siempre denegada: la web no usa cookies de marketing
 * y el banner solo pide permiso para la analítica.
 */
const DENIED_STATE = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'denied'
} as const;

const GRANTED_STATE = {
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  analytics_storage: 'granted'
} as const;

/**
 * Carga Google Analytics 4 con Consent Mode v2.
 *
 * La etiqueta se carga siempre para poder contar visitas y conversiones de
 * forma agregada y sin cookies (pings sin identificadores) cuando la persona
 * rechaza o todavía no ha decidido. Las cookies `_ga` solo se crean si acepta.
 */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly router = inject(Router);
  private started = false;
  private initialized = false;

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

  /** Arranca la medición, la escucha de navegación y los clics en WhatsApp. */
  start(): void {
    if (!isPlatformBrowser(this.platformId) || this.started) {
      return;
    }
    this.started = true;

    this.initTag(this.consent() === 'granted' ? 'granted' : 'denied');

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.pageView(this.router.url));

    // Si la navegación inicial ya ocurrió, NavigationEnd no se repite:
    // enviamos la vista de la página actual una sola vez.
    if (this.router.navigated) {
      this.pageView(this.router.url);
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

  /** La persona acepta: se guarda, se concede y se mide la página actual. */
  grant(): void {
    this.setConsent('granted');
    this.updateConsent('granted');
    this.pageView(this.router.url);
  }

  /**
   * La persona rechaza o retira el consentimiento: se deniega y se borran las
   * cookies ya creadas. La medición sigue en modo sin cookies.
   */
  deny(): void {
    this.setConsent('denied');
    this.updateConsent('denied');
    this.clearCookies();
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
    this.updateConsent('denied');
    this.clearCookies();
  }

  /** Envía un evento a GA4. Sin consentimiento viaja sin cookies ni identificadores. */
  track(name: string, params: Record<string, unknown> = {}): void {
    if (!isPlatformBrowser(this.platformId) || !this.initialized || !window.gtag) {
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

  /** El estado por defecto tiene que llegar antes que el script de Google. */
  private initTag(initial: ConsentValue): void {
    window.dataLayer = window.dataLayer ?? [];
    window.gtag =
      window.gtag ??
      function gtag() {
        // gtag.js solo procesa el objeto `arguments`: si se empuja un array
        // (por ejemplo con `...args`) lo ignora y no envía nada a GA4.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer?.push(arguments);
      };

    window.gtag('consent', 'default', initial === 'granted' ? GRANTED_STATE : DENIED_STATE);
    window.gtag('js', new Date());
    window.gtag('config', GA_MEASUREMENT_ID, {
      // Sin page_view automático: lo envía pageView() en cada navegación.
      send_page_view: false,
      // Conserva el origen de la visita sin cookies y sin datos publicitarios.
      url_passthrough: true,
      ads_data_redaction: true
    });

    if (!document.getElementById('ga4-script')) {
      const script = document.createElement('script');
      script.id = 'ga4-script';
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
      document.head.appendChild(script);
    }

    this.initialized = true;
  }

  private updateConsent(value: ConsentValue): void {
    if (!isPlatformBrowser(this.platformId) || !this.initialized || !window.gtag) {
      return;
    }
    window.gtag('consent', 'update', value === 'granted' ? GRANTED_STATE : DENIED_STATE);
  }

  /** Elimina las cookies de medición ya creadas al retirar el consentimiento. */
  private clearCookies(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (name === '_ga' || name === '_gid' || name.startsWith('_ga_')) {
        document.cookie = `${name}=; Path=/; Max-Age=0; SameSite=Lax`;
      }
    }
  }

  private pageView(url: string): void {
    const path = url.split(/[?#]/)[0] || '/';
    this.track('page_view', {
      page_path: path,
      page_location: `${window.location.origin}${path}`,
      page_title: document.title
    });
  }
}
