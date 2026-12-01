import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { articleSeo, PageSeo, SITE_URL } from '../data/seo-data';
import { Article } from '../models/article.models';

const DEFAULT_IMAGE = '/images/for_all.jpg';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private started = false;

  /** Escucha la navegación y aplica el SEO de la ruta activa. */
  start(): void {
    if (this.started) {
      return;
    }
    this.started = true;

    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.apply(this.deepestSeo()));
  }

  private deepestSeo(): PageSeo | undefined {
    let route = this.route;
    while (route.firstChild) {
      route = route.firstChild;
    }

    const data = route.snapshot.data;
    const seo = data['seo'] as PageSeo | undefined;
    if (seo) {
      return seo;
    }

    const article = data['article'] as Article | undefined;
    return article ? articleSeo(article) : undefined;
  }

  private apply(seo: PageSeo | undefined): void {
    if (!seo) {
      return;
    }

    const path = this.router.url.split(/[?#]/)[0] || '/';
    const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path.replace(/\/$/, '')}`;
    const imageUrl = `${SITE_URL}${seo.image ?? DEFAULT_IMAGE}`;

    this.title.setTitle(seo.title);

    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({
      name: 'robots',
      content:
        seo.robots ?? 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
    });

    this.meta.updateTag({ property: 'og:title', content: seo.title });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:type', content: seo.ogType ?? 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: 'Tantra para Parejas' });
    this.meta.updateTag({ property: 'og:locale', content: 'es_ES' });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: imageUrl });
    this.meta.updateTag({ property: 'og:image:alt', content: 'Tantra para Parejas · Barcelona' });
    if (seo.imageWidth && seo.imageHeight) {
      this.meta.updateTag({ property: 'og:image:width', content: String(seo.imageWidth) });
      this.meta.updateTag({ property: 'og:image:height', content: String(seo.imageHeight) });
    }

    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: seo.title });
    this.meta.updateTag({ name: 'twitter:description', content: seo.description });
    this.meta.updateTag({ name: 'twitter:image', content: imageUrl });
    this.meta.updateTag({ name: 'twitter:image:alt', content: 'Tantra para Parejas · Barcelona' });

    this.setCanonical(canonicalUrl);
    this.setJsonLd(seo.jsonLd ?? []);
  }

  private setCanonical(url: string): void {
    let link = this.document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setJsonLd(blocks: unknown[]): void {
    this.document
      .querySelectorAll('script[data-seo-jsonld]')
      .forEach((script) => script.remove());

    for (const block of blocks) {
      const script = this.document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      script.setAttribute('data-seo-jsonld', '');
      script.textContent = JSON.stringify(block).replace(/</g, '\\u003c');
      this.document.head.appendChild(script);
    }
  }
}
