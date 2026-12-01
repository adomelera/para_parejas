import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {provideRouter, withInMemoryScrolling, withNavigationErrorHandler} from '@angular/router';

import {routes} from './app.routes';
import {isChunkLoadError, recoverFromStaleChunk} from './utils/chunk-recovery';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({
        // Al cambiar de página empieza arriba; al volver atrás recupera dónde estabas.
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      }),
      // Un despliegue deja obsoletos los chunks que la pestaña tenía abiertos:
      // en vez de dejar el botón muerto, recargamos con el HTML actual.
      withNavigationErrorHandler((event) => {
        if (isChunkLoadError(event.error)) recoverFromStaleChunk();
      }),
    ),
  ],
};
