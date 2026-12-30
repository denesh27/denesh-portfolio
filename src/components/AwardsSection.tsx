import { useEffect, useState } from 'react';
import { Award, ChevronLeft, ChevronRight, Images, X } from 'lucide-react';
import { AWARDS, type AwardItem } from '../data/portfolio';

export function AwardsSection() {
  const [selectedAward, setSelectedAward] = useState<AwardItem | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const openAward = (award: AwardItem) => {
    setSelectedAward(award);
    setPhotoIndex(0);
  };

  useEffect(() => {
    if (!selectedAward) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedAward(null);
      } else if (e.key === 'ArrowRight') {
        setPhotoIndex((prev) => (prev + 1) % selectedAward.photos.length);
      } else if (e.key === 'ArrowLeft') {
        setPhotoIndex((prev) => (prev - 1 + selectedAward.photos.length) % selectedAward.photos.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedAward]);

  return (
    <section id="awards" className="border-t border-slate-200/80 bg-white py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono-meta text-xs font-medium uppercase tracking-[0.12em] text-blue-700">
              Recognition &amp; Leadership
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-[-0.025em] text-slate-900 sm:text-4xl">
              Awards &amp; community impact.
            </h2>
          </div>
          <p className="text-sm text-slate-500">Click any card to view event photos</p>
        </div>

        {/* Compact 2x2 Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {AWARDS.map((award) => {
            const cover = award.photos[0];
            return (
              <button
                key={award.id}
                type="button"
                onClick={() => openAward(award)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-[#F8FAFC] text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white hover:shadow-[0_14px_30px_-16px_rgba(15,23,42,0.14)] sm:flex-row"
              >
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-slate-200 sm:aspect-auto sm:w-44 md:w-48">
                  <img
                    src={cover.src}
                    alt={cover.caption}
                    width={1100}
                    height={760}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="font-mono-meta absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-slate-900/80 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-sm">
                    <Images className="h-3 w-3" aria-hidden="true" />
                    <span>{award.photos.length}</span>
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-meta text-xs font-medium text-blue-700">{award.date}</span>
                      <Award className="h-4 w-4 text-slate-400 transition-colors group-hover:text-blue-700" aria-hidden="true" />
                    </div>
                    <h3 className="mt-1.5 text-base font-bold leading-snug text-slate-900">
                      {award.title}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-slate-500">{award.institution}</p>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{award.summary}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedAward && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="award-lightbox-title"
          onClick={() => setSelectedAward(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/75 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
              <div>
                <p className="font-mono-meta text-xs font-medium text-blue-700">
                  {selectedAward.institution} · {selectedAward.date}
                </p>
                <h3 id="award-lightbox-title" className="mt-0.5 text-lg font-bold text-slate-900">
                  {selectedAward.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAward(null)}
                aria-label="Close photo gallery"
                className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto p-6">
              <div className="relative overflow-hidden rounded-2xl bg-slate-950">
                <img
                  src={selectedAward.photos[photoIndex].src}
                  alt={selectedAward.photos[photoIndex].caption}
                  width={1100}
                  height={760}
                  className="aspect-[16/11] w-full object-contain"
                />

                {selectedAward.photos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setPhotoIndex((prev) => (prev - 1 + selectedAward.photos.length) % selectedAward.photos.length)
                      }
                      aria-label="Previous photo"
                      className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-md transition-colors hover:bg-white"
                    >
                      <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setPhotoIndex((prev) => (prev + 1) % selectedAward.photos.length)}
                      aria-label="Next photo"
                      className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-slate-900 shadow-md transition-colors hover:bg-white"
                    >
                      <ChevronRight className="h-5 w-5" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              <p className="mt-3 text-sm text-slate-700">{selectedAward.photos[photoIndex].caption}</p>

              {/* Thumbnail Strip */}
              <div className="mt-4 flex flex-wrap gap-2">
                {selectedAward.photos.map((photo, idx) => (
                  <button
                    key={photo.src}
                    type="button"
                    onClick={() => setPhotoIndex(idx)}
                    className={`inline-flex min-h-[40px] cursor-pointer items-center rounded-full px-3.5 text-xs font-semibold transition-colors ${
                      idx === photoIndex
                        ? 'bg-slate-900 text-white'
                        : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    {photo.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
