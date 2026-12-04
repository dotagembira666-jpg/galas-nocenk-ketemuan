"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

type PhotoItem = {
  id: string;
  src: string;
  title: string;
  alt: string;
};

export default function GalleryLightbox({ photos }: { photos: PhotoItem[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => setIsMounted(true), []);

  const close = useCallback(() => setActiveIndex(null), []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) =>
      current === null || photos.length < 2
        ? current
        : (current - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) =>
      current === null || photos.length < 2
        ? current
        : (current + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const oldOverflow = document.body.style.overflow;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = oldOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeIndex, close, showNext, showPrevious]);

  const activePhoto = activeIndex === null ? null : photos[activeIndex];

  return (
    <>
      <div className="gallery">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className="photo photoButton"
            onClick={() => setActiveIndex(index)}
            aria-label={`Perbesar foto ${photo.title}`}
            aria-haspopup="dialog"
          >
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <span>{photo.title}</span>
          </button>
        ))}
      </div>

      {isMounted && activePhoto
        ? createPortal(
            <div
              className="galleryLightbox"
              role="dialog"
              aria-modal="true"
              aria-label={`Foto diperbesar: ${activePhoto.title}`}
              onClick={close}
            >
              <button
                type="button"
                className="lightboxClose"
                onClick={close}
                aria-label="Tutup foto"
              >
                ×
              </button>

              {photos.length > 1 && (
                <button
                  type="button"
                  className="lightboxArrow lightboxPrev"
                  onClick={(event) => {
                    event.stopPropagation();
                    showPrevious();
                  }}
                  aria-label="Foto sebelumnya"
                >
                  ‹
                </button>
              )}

              <figure
                className="lightboxContent"
                onClick={(event) => event.stopPropagation()}
              >
                <img src={activePhoto.src} alt={activePhoto.alt} />
                <figcaption className="lightboxCaption">
                  {activePhoto.title}
                  <small>{activeIndex! + 1} / {photos.length}</small>
                </figcaption>
              </figure>

              {photos.length > 1 && (
                <button
                  type="button"
                  className="lightboxArrow lightboxNext"
                  onClick={(event) => {
                    event.stopPropagation();
                    showNext();
                  }}
                  aria-label="Foto berikutnya"
                >
                  ›
                </button>
              )}
            </div>,
            document.body
          )
        : null}

      <style jsx global>{`
        .photoButton {
          appearance: none;
          -webkit-appearance: none;
          display: block;
          position: relative;
          width: 100%;
          min-width: 0;
          padding: 0;
          border: 0;
          border-radius: inherit;
          background: transparent;
          color: inherit;
          text-align: left;
          font: inherit;
          cursor: zoom-in;
          overflow: hidden;
          touch-action: manipulation;
        }
        .photoButton img {
          display: block;
          width: 100%;
          height: 185px;
          min-height: 145px;
          object-fit: cover;
          transition: transform .3s ease;
          pointer-events: none;
        }
        .photoButton span {
          pointer-events: none;
        }
        .photoButton:hover img,
        .photoButton:focus-visible img {
          transform: scale(1.04);
        }
        .galleryLightbox {
          position: fixed;
          inset: 0;
          z-index: 2147483647;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 64px 76px;
          background: rgba(18, 5, 10, .96);
          backdrop-filter: blur(5px);
        }
        .lightboxContent {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          max-width: 100%;
          max-height: 100%;
          margin: 0;
        }
        .lightboxContent img {
          display: block;
          max-width: min(90vw, 1400px);
          max-height: calc(100vh - 155px);
          width: auto;
          height: auto;
          object-fit: contain;
          border: 5px solid #f8efe2;
          border-radius: 5px;
          box-shadow: 0 15px 60px rgba(0, 0, 0, .45);
        }
        .lightboxCaption {
          margin-top: 12px;
          color: #f5dfaa;
          text-align: center;
          font: 17px Georgia, serif;
        }
        .lightboxCaption small {
          display: block;
          margin-top: 5px;
          color: #d4c1b4;
          font: 12px Arial, sans-serif;
        }
        .lightboxClose {
          position: absolute;
          top: 14px;
          right: 22px;
          z-index: 2;
          width: 48px;
          height: 48px;
          border: 0;
          background: transparent;
          color: white;
          font-size: 42px;
          line-height: 1;
          cursor: pointer;
        }
        .lightboxArrow {
          position: absolute;
          top: 50%;
          z-index: 2;
          transform: translateY(-50%);
          width: 48px;
          height: 58px;
          border: 1px solid rgba(255, 255, 255, .35);
          border-radius: 8px;
          background: rgba(255, 255, 255, .12);
          color: white;
          font-size: 42px;
          line-height: 1;
          cursor: pointer;
        }
        .lightboxPrev { left: 18px; }
        .lightboxNext { right: 18px; }
        @media (max-width: 600px) {
          .galleryLightbox { padding: 60px 12px 76px; }
          .lightboxContent img {
            max-width: 94vw;
            max-height: calc(100vh - 175px);
          }
          .lightboxArrow {
            top: auto;
            bottom: 12px;
            transform: none;
            width: 44px;
            height: 44px;
            font-size: 32px;
          }
          .lightboxPrev { left: calc(50% - 54px); }
          .lightboxNext { right: calc(50% - 54px); }
        }
      `}</style>
    </>
  );
}
