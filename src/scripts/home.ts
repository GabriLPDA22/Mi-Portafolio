/** Portada: títulos, vídeos, carta y escenas. Las escenas van en su propio archivo, tras la carga. */
import { initContact } from './contact';
import { initMotionToggle } from './motion';
import { initReveal } from './reveal';
import { initVideos } from './videos';

initReveal();
initContact();

const start = () => {
  initVideos();
  void import('./scenes').then(({ initScenes }) => {
    initScenes();
    initMotionToggle();
  });
};
if (document.readyState === 'complete') start();
else addEventListener('load', start, { once: true });
