import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';

const resultPhotos = [
  'carpet-cleaning.png',
  'living-room.jpg',
  'carpet-rugs.jpg',
  'upholstery-cleaning.jpg',
  'chair-cleaning.jpg',
].map((file) => ({
  file,
  caption: file
    .replace(/\.[^.]+$/, '')
    .replace(/[-_]/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase()),
}));

export const Results: React.FC = () => {
  const [isTouching, setIsTouching] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof resultPhotos)[number] | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedPhoto(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  if (resultPhotos.length === 0) return null;

  return (
    <section id="results" className="bg-white py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-5 text-center text-xs font-bold uppercase tracking-widest text-brand-turquoise">
          Our Results
        </h2>

        <div
          className={`results-strip no-scrollbar overflow-x-auto overflow-y-hidden ${
            isTouching ? 'is-paused' : ''
          }`}
          aria-label="UVA cleaning results photos"
          onTouchStart={() => setIsTouching(true)}
          onTouchEnd={() => setIsTouching(false)}
          onTouchCancel={() => setIsTouching(false)}
        >
          <div className="results-strip-track flex w-max">
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="flex shrink-0 gap-4 pr-4"
                aria-hidden={copy === 1}
              >
                {resultPhotos.map((photo) => (
                  <button
                    key={`${copy}-${photo.file}`}
                    type="button"
                    tabIndex={copy === 1 ? -1 : 0}
                    onClick={() => setSelectedPhoto(photo)}
                    className="group relative h-48 w-64 shrink-0 overflow-hidden rounded-2xl bg-white text-center shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-turquoise sm:h-56 sm:w-72"
                    aria-label={`View ${photo.caption}`}
                  >
                    <img
                      src={`/results/${photo.file}`}
                      alt={copy === 1 ? '' : photo.caption}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0F1A2E]/90 to-transparent px-4 pb-4 pt-12 text-center font-semibold text-white">
                      {photo.caption}
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0F1A2E]/95 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.caption}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue text-white transition-colors hover:bg-brand-blue-hover sm:right-8 sm:top-8"
              aria-label="Close photo"
            >
              <X size={22} />
            </button>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(event) => event.stopPropagation()}
              className="flex max-h-[85vh] w-full max-w-5xl flex-col items-center gap-4"
            >
              <img
                src={`/results/${selectedPhoto.file}`}
                alt={selectedPhoto.caption}
                className="max-h-[75vh] max-w-full rounded-2xl object-contain"
              />
              <p className="text-center text-lg font-bold text-white">
                {selectedPhoto.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
