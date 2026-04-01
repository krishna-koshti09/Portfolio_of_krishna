import { useEffect, useState, useRef } from 'react';

export const useInView = (options = {}) => {
  const [inView, setInView] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (options.triggerOnce) {
        if (entry.isIntersecting) {
          setInView(true);
        }
      } else {
        setInView(entry.isIntersecting);
      }
    }, {
      threshold: options.threshold || 0
    });

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [options.threshold, options.triggerOnce]);

  return [ref, inView];
};
