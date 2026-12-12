'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Image from 'next/image';
import type { LightGallery } from 'lightgallery/lightgallery';
import type { AfterSlideDetail } from 'lightgallery/lg-events';

interface GalleryImage {
  url: string;
  alt: string;
  category: string;
}

interface ImageGalleryProps {
  images: GalleryImage[];
}

export default function ImageGallery({ images }: ImageGalleryProps) {
  const lightboxItemsRef = useRef<HTMLDivElement>(null);
  const lgRef = useRef<LightGallery | null>(null);
  const [selectedIndex, setCurrentIndex] = useState(0);
  const currentIndex = selectedIndex < images.length ? selectedIndex : 0;
  const imageSignature = useMemo(
    () => images.map((image) => image.url).join('|'),
    [images]
  );

  useEffect(() => {
    let cancelled = false;
    const container = lightboxItemsRef.current;
    const handleAfterSlide = (event: Event) => {
      setCurrentIndex((event as CustomEvent<AfterSlideDetail>).detail.index);
    };
    container?.addEventListener('lgAfterSlide', handleAfterSlide);

    // Load lightgallery dynamically only on client side
    const loadGallery = async () => {
      try {
        if (!lightboxItemsRef.current || imageSignature.length === 0 || lgRef.current) {
          return;
        }

        const lightGallery = (await import('lightgallery')).default;
        const lgThumbnail = (await import('lightgallery/plugins/thumbnail')).default;
        const lgZoom = (await import('lightgallery/plugins/zoom')).default;
        
        // Load CSS via link tags instead of imports
        if (!document.querySelector('[data-lightgallery-css]')) {
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = 'https://cdnjs.cloudflare.com/ajax/libs/lightgallery/2.7.0/lightgallery.min.css';
          link.setAttribute('data-lightgallery-css', 'main');
          document.head.appendChild(link);
        }

        if (lightboxItemsRef.current && imageSignature.length > 0 && !cancelled) {
          const instance = lightGallery(lightboxItemsRef.current, {
            plugins: [lgThumbnail, lgZoom],
            speed: 500,
            licenseKey: 'your_license_key_here',
            mobileSettings: {
              controls: true,
              showCloseIcon: true,
              download: false,
              rotate: false,
            },
          });

          lgRef.current = instance;
        }
      } catch (error) {
        console.error('Failed to load lightgallery:', error);
      }
    };

    loadGallery();

    return () => {
      cancelled = true;
      container?.removeEventListener('lgAfterSlide', handleAfterSlide);
      if (lgRef.current) {
        lgRef.current.destroy();
        lgRef.current = null;
      }
    };
  }, [imageSignature]);

  const handleThumbnailClick = (index: number) => {
    setCurrentIndex(index);
  };

  const handlePreviousImage = () => {
    setCurrentIndex((currentIndex - 1 + images.length) % images.length);
  };

  const handleNextImage = () => {
    setCurrentIndex((currentIndex + 1) % images.length);
  };

  const toPictureSrc = (url: string) => `/pictures/${url.replace(/^\/?pictures\//, '')}`;

  const handleMainImageClick = () => {
    if (lgRef.current) {
      lgRef.current.openGallery(currentIndex);
      return;
    }

    const fallback = toPictureSrc(images[currentIndex].url);
    window.open(fallback, '_blank', 'noopener,noreferrer');
  };

  if (images.length === 0) {
    return null;
  };

  const currentImage = images[currentIndex];
  const currentImageSrc = toPictureSrc(currentImage.url);

  return (
    <div className="mb-12">
      {/* Hidden lightbox source list */}
      <div ref={lightboxItemsRef} className="hidden h-0 w-0 overflow-hidden absolute">
        {images.map((photo, index) => (
          <a
            key={index}
            href={toPictureSrc(photo.url)}
            data-lg-size="1280-720"
            data-index={index}
          >
            {photo.alt}
          </a>
        ))}
      </div>

      {/* Main image controlled by thumbnail state */}
      <div className="relative w-full">
        <button type="button" onClick={handleMainImageClick} className="w-full text-left block">
          <Image
            src={currentImageSrc}
            alt={currentImage.alt}
            width={1600}
            height={900}
            sizes="(max-width: 768px) 100vw, 1024px"
            priority={currentIndex === 0}
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </button>
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePreviousImage}
              aria-label="View previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-2xl font-semibold text-white transition hover:bg-black/65"
            >
              &#8249;
            </button>
            <button
              type="button"
              onClick={handleNextImage}
              aria-label="View next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 px-3 py-2 text-2xl font-semibold text-white transition hover:bg-black/65"
            >
              &#8250;
            </button>
          </>
        )}
      </div>

      {/* Carousel Thumbnails */}
      <div className="mt-6 flex gap-2 overflow-x-auto pb-2 min-h-fit">
        {images.map((photo, index) => (
          <button
            key={index}
            onClick={() => handleThumbnailClick(index)}
            className={`flex-shrink-0 h-20 w-24 rounded-lg overflow-hidden border-2 transition-all ${
              index === currentIndex
                ? 'border-blue-500 opacity-100 scale-105'
                : 'border-gray-300 opacity-60 hover:opacity-100'
            }`}
            type="button"
          >
            <Image
              src={toPictureSrc(photo.url)}
              alt={photo.alt}
              width={96}
              height={80}
              sizes="96px"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>

      {/* Image Counter - Hidden to avoid lightgallery positioning issues */}
      <div className="mt-4 text-center text-gray-600 hidden">
        <p className="text-sm">
          {currentIndex + 1} / {images.length}
        </p>
      </div>
    </div>
  );
}
