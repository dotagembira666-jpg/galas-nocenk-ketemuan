
"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

type PhotoItem = {
  id: string;
  src: string;
  title: string;
  alt: string;
};

export default function GalleryLightbox({
  photos,
}: {
  photos: PhotoItem[];
}) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const close = () => setActiveIndex(null);

  const showPrevious = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current - 1 + photos.length) % photos.length
    );
  };

  const showNext = () => {
    setActiveIndex((current) =>
      current === null
        ? null
        : (current + 1) % photos.length
    );
  };

  useEffect(() => {
    if (activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowLeft") showPrevious();
      if (event.key === "ArrowRight") showNext();
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, photos.length]);

  const activePhoto =
    activeIndex !== null ? photos[activeIndex] : null;

  return (
    <>
      <div className="gallery">
        {photos.map((photo, index) => (
          <button
            type="button"
            className="photo photoButton"
            key={photo.id}
            onClick={() => {
  console.log("FOTO DIKLIK:", photo.title);
  setActiveIndex(index);
}}
            aria-label={`Perbesar foto ${photo.title}`}
          >
            <img src={photo.src} alt={photo.alt} />
            <span>{photo.title}</span>
          </button>
        ))}
      </div>

      {mounted &&
        activePhoto &&
        createPortal(
          <div
            className="galleryLightbox"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Foto diperbesar"
          >
            <button
              type="button"
              className="lightboxClose"
              onClick={close}
              aria-label="Tutup"
            >
              &times;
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
                &#8249;
              </button>
            )}

            <div
              className="lightboxContent"
              onClick={(event) => event.stopPropagation()}
            >
              <img src={activePhoto.src} alt={activePhoto.alt} />

              <div className="lightboxCaption">
                {activePhoto.title}
                <small>
                  {activeIndex! + 1} / {photos.length}
                </small>
              </div>
            </div>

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
                &#8250;
              </button>
            )}
          </div>,
          document.body
        )}

      <style jsx global>{`
        .photoButton {
          display: block;
          width: 100%;
          padding: 0;
          border: 0;
          background: transparent;
          color: inherit;
          text-align: left;
          font: inherit;
          cursor: zoom-in;
        }

        .photoButton img {
          display: block;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.35s ease;
        }

        .photoButton:hover img {
          transform: scale(1.035);
        }

        .galleryLightbox {
          position: fixed;
          inset: 0;
          z-index: 2147483647;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 55px 75px;
          background: rgba(18, 5, 10, 0.96);
          backdrop-filter: blur(5px);
        }

        .lightboxContent {
          display: flex;
          flex-direction: column;
          align-items: center;
          max-width: 100%;
          max-height: 100%;
        }

        .lightboxContent img {
          display: block;
          max-width: 90vw;
          max-height: calc(100vh - 150px);
          width: auto;
          height: auto;
          object-fit: contain;
          border: 5px solid #f8efe2;
          border-radius: 5px;
          box-shadow: 0 15px 60px rgba(0, 0, 0, 0.45);
        }

        .lightboxCaption {
          margin-top: 14px;
          color: #f5dfaa;
          text-align: center;
          font-family: Georgia, serif;
          font-size: 17px;
        }

        .lightboxCaption small {
          display: block;
          margin-top: 5px;
          color: #d4c1b4;
          font-family: Arial, sans-serif;
          font-size: 12px;
        }

        .lightboxClose {
          position: absolute;
          top: 16px;
          right: 25px;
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
          transform: translateY(-50%);
          width: 48px;
          height: 58px;
          border: 1px solid rgba(255, 255, 255, 0.35);
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.12);
          color: white;
          font-size: 42px;
          line-height: 1;
          cursor: pointer;
        }

        .lightboxPrev {
          left: 18px;
        }

        .lightboxNext {
          right: 18px;
        }

        @media (max-width: 600px) {
          .galleryLightbox {
            padding: 55px 14px;
          }

          .lightboxContent img {
            max-width: 94vw;
            max-height: calc(100vh - 170px);
          }

          .lightboxArrow {
            top: auto;
            bottom: 15px;
            transform: none;
            width: 44px;
            height: 44px;
            font-size: 32px;
          }

          .lightboxPrev {
            left: calc(50% - 55px);
          }

          .lightboxNext {
            right: calc(50% - 55px);
          }
        }
      `}</style>
    </>
  );
}
