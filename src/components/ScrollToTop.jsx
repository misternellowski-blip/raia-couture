import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Se c'è un hash nell'URL (es. #contatti), trova l'elemento e scorri fino a lì
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        // Un piccolo timeout assicura che la pagina sia stata caricata prima di scorrere
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      // Se non c'è hash, scorri in cima alla pagina
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null; // Questo componente non mostra nulla a schermo, fa solo il suo lavoro in background
}