// Scroll reveal script
import { useEffect } from 'react';

const useScrollReveal = () => {
  useEffect(() => {
    const img = document.querySelector('img[data-scroll-reveal]');
    const reveal = () => {
      const top = img.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      if (top < windowHeight - 50) img.classList.add('visible');
    };
    window.addEventListener('scroll', reveal);
    reveal();
    return () => window.removeEventListener('scroll', reveal);
  }, []);
};

export default useScrollReveal;
