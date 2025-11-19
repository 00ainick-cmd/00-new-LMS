import { useState, useEffect, useRef } from 'react';
import { useDataMode } from '../contexts/DataModeContext';

interface LazyImageOptions {
  lowQualitySrc?: string;
  rootMargin?: string;
  threshold?: number;
}

export function useLazyImage(
  src: string,
  options: LazyImageOptions = {}
) {
  const { isReducedData } = useDataMode();
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [currentSrc, setCurrentSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const {
    lowQualitySrc,
    rootMargin = '50px',
    threshold = 0.1
  } = options;

  // Intersection Observer for lazy loading
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, [rootMargin, threshold]);

  // Load image when in view
  useEffect(() => {
    if (!isInView) return;

    // Use low quality if in reduced data mode
    const targetSrc = isReducedData && lowQualitySrc ? lowQualitySrc : src;

    const img = new Image();
    img.src = targetSrc;

    img.onload = () => {
      setCurrentSrc(targetSrc);
      setIsLoaded(true);
    };

    img.onerror = () => {
      // Fallback to original src if low quality fails
      if (targetSrc === lowQualitySrc) {
        setCurrentSrc(src);
      }
      setIsLoaded(true);
    };
  }, [isInView, src, lowQualitySrc, isReducedData]);

  return {
    imgRef,
    isLoaded,
    currentSrc,
    isInView
  };
}
