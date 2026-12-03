import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject } from '@angular/core';

/** Largo máximo de cada valor, para que un enlace mal formado no alargue el correo. */
const MAX_LENGTH = 120;

/**
 * De dónde llegó la persona que escribe.
 *
 * Se lee una sola vez, al entrar, y vive en memoria: no se guarda en cookies ni
 * en el navegador. Por eso no necesita consentimiento y funciona igual cuando
 * la persona rechaza las cookies analíticas.
 *
 * El límite es el de siempre: si alguien entra hoy con un enlace de Instagram y
 * escribe dentro de tres días, esa segunda visita es «directa».
 */
@Injectable({ providedIn: 'root' })
export class AttributionService {
  private readonly platformId = inject(PLATFORM_ID);
  private captured = false;

  private source = '';
  private medium = '';
  private campaign = '';
  private content = '';
  private term = '';
  private clickId = '';
  private referrer = '';
  private landing = '';

  /** Guarda los datos de la primera página vista. Se llama una vez al arrancar. */
  start(): void {
    if (!isPlatformBrowser(this.platformId) || this.captured) {
      return;
    }
    this.captured = true;

    const params = new URLSearchParams(window.location.search);
    const pick = (key: string) => (params.get(key) ?? '').trim().slice(0, MAX_LENGTH);

    this.source = pick('utm_source');
    this.medium = pick('utm_medium');
    this.campaign = pick('utm_campaign');
    this.content = pick('utm_content');
    this.term = pick('utm_term');
    this.clickId = pick('gclid') || pick('msclkid');
    this.referrer = this.externalReferrer(document.referrer);
    this.landing = window.location.pathname.slice(0, MAX_LENGTH) || '/';
  }

  /** Línea legible para el correo: «instagram / story · campaña articulo1 · desde l.instagram.com». */
  describe(): string {
    const origin = [this.source, this.medium].filter(Boolean).join(' / ');
    const parts: string[] = [];

    if (origin) {
      parts.push(origin);
    }
    if (this.campaign) {
      parts.push(`campaña ${this.campaign}`);
    }
    if (this.content) {
      parts.push(this.content);
    }
    if (this.term) {
      parts.push(`término «${this.term}»`);
    }
    if (this.clickId) {
      parts.push('con identificador de anuncio');
    }
    if (this.referrer) {
      parts.push(`desde ${this.referrer}`);
    }
    if (!parts.length) {
      parts.push('directo o sin datos de origen');
    }

    return parts.join(' · ');
  }

  /** Página por la que entró, aunque después navegara a otra. */
  landingPage(): string {
    return this.landing || '/';
  }

  /** Dominio del referente, solo si es externo: la ruta interna no aporta nada. */
  private externalReferrer(referrer: string): string {
    if (!referrer) {
      return '';
    }
    try {
      const url = new URL(referrer);
      if (url.origin === window.location.origin) {
        return '';
      }
      const path = url.pathname === '/' ? '' : url.pathname.replace(/\/$/, '');
      return `${url.hostname.replace(/^www\./, '')}${path}`.slice(0, MAX_LENGTH);
    } catch {
      return '';
    }
  }
}
