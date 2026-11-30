import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { BottomNavComponent } from './components/bottom-nav/bottom-nav';
import { HeaderComponent } from './components/header/header';
import { APP_CONFIG } from './data/tantra-data';
import { SeoService } from './services/seo.service';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, BottomNavComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly router = inject(Router);
  private readonly seo = inject(SeoService);
  readonly appConfig = APP_CONFIG;

  constructor() {
    this.seo.start();
  }

  navigateToTalleres(): void {
    this.router.navigate(['/talleres']);
  }
}
