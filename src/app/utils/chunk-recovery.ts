/**
 * Si la pestaña se quedó abierta desde antes de un despliegue, el HTML que tiene
 * en memoria apunta a chunks con un hash que ya no existe. Al pulsar un enlace
 * a una ruta con carga diferida (talleres, sesiones…), la importación falla y el
 * botón parece no hacer nada.
 *
 * Aquí detectamos ese fallo y recargamos una vez para que la página vuelva a
 * pedir el HTML y los chunks actuales. El guardado en sessionStorage evita que
 * un error real de red provoque un bucle de recargas.
 */
const CHUNK_ERROR =
  /failed to fetch dynamically imported module|error loading dynamically imported module|importing a module script failed|chunkloaderror|dynamically imported module/i;

const GUARD_KEY = 'chunk-recovery-at';
const GUARD_MS = 15_000;

export function isChunkLoadError(value: unknown): boolean {
  if (value instanceof Error) return CHUNK_ERROR.test(value.message);

  if (typeof value === 'string') return CHUNK_ERROR.test(value);

  if (value && typeof value === 'object') {
    const record = value as { message?: unknown; src?: unknown };
    return CHUNK_ERROR.test(`${record.message ?? ''} ${record.src ?? ''}`);
  }

  return false;
}

/** Recarga una sola vez por ventana de tiempo para no entrar en bucle. */
export function recoverFromStaleChunk(): void {
  if (typeof window === 'undefined') return;

  try {
    const last = Number(sessionStorage.getItem(GUARD_KEY) ?? 0);
    if (Number.isFinite(last) && Date.now() - last < GUARD_MS) return;
    sessionStorage.setItem(GUARD_KEY, String(Date.now()));
  } catch {
    // Sin sessionStorage (modo privado estricto) no hay guardado posible.
  }

  window.location.reload();
}

export function installChunkRecovery(): void {
  if (typeof window === 'undefined') return;

  window.addEventListener('unhandledrejection', (event) => {
    if (isChunkLoadError(event.reason)) recoverFromStaleChunk();
  });

  // Los fallos al descargar un <script> llegan como evento de recurso.
  window.addEventListener(
    'error',
    (event) => {
      const target = event.target;

      if (isChunkLoadError(target instanceof HTMLScriptElement ? target.src : event.message)) {
        recoverFromStaleChunk();
      }
    },
    true
  );
}
