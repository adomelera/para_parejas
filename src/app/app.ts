import { isPlatformBrowser } from '@angular/common';
import { ChangeDetectionStrategy, Component, PLATFORM_ID, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav';
import { ConsentBannerComponent } from './components/consent-banner/consent-banner';
import { HeaderComponent } from './components/header/header';
import { SiteFooterComponent } from './components/site-footer/site-footer';
import { APP_CONFIG } from './data/tantra-data';
import { AnalyticsService } from './services/analytics.service';
import { AttributionService } from './services/attribution.service';
import { SeoService } from './services/seo.service';
import { installChunkRecovery } from './utils/chunk-recovery';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, BottomNavComponent, SiteFooterComponent, ConsentBannerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);
  private readonly analytics = inject(AnalyticsService);
  private readonly attribution = inject(AttributionService);
  private readonly platformId = inject(PLATFORM_ID);
  readonly appConfig = APP_CONFIG;

  constructor() {
    if (isPlatformBrowser(this.platformId)) installChunkRecovery();
    this.seo.start();
    this.attribution.start();
    this.analytics.start();
  }

  navigateToTalleres(): void {
    this.router.navigate(['/talleres']);
  }
}
