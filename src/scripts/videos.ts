/**
 * Vídeos en bucle: el póster y el archivo se piden al acercarse, se paran fuera de la vista y con el
 * botón de pausa. Con movimiento reducido o ahorro de datos se queda el póster.
 */
import { isPaused, onPauseChange, still } from './motion';

const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

export function initVideos() {
  const visible = new Set<HTMLVideoElement>();
  const sync = (video: HTMLVideoElement) => {
    if (!visible.has(video) || isPaused() || still || saveData) {
      video.pause();
      return;
    }
    if (!video.src) video.src = video.dataset.src!;
    video.play().catch(() => {
      /* el navegador no deja reproducir: se queda el póster */
    });
  };
  const near = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        const video = target as HTMLVideoElement;
        video.poster = video.dataset.poster!;
        near.unobserve(video);
      }
    },
    { rootMargin: '100% 0px' },
  );
  const playing = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        const video = target as HTMLVideoElement;
        if (isIntersecting) visible.add(video);
        else visible.delete(video);
        sync(video);
      }
    },
    { rootMargin: '20% 0px' },
  );
  document.querySelectorAll<HTMLVideoElement>('video[data-src]').forEach((video) => {
    if (video.dataset.poster) near.observe(video);
    playing.observe(video);
  });
  onPauseChange(() => visible.forEach(sync));
}
