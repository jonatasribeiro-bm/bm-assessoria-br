import { useState } from 'react';
import { Play } from 'lucide-react';
import { videoTestimonials } from '../data/site';
import { FadeUp } from './MotionPrimitives';

export default function VideoTestimonialsSection() {
  const [showAll, setShowAll] = useState(false);
  const [activeVideoIds, setActiveVideoIds] = useState<Record<string, boolean>>({});

  const visibleVideos = showAll ? videoTestimonials : videoTestimonials.slice(0, 6);

  function activateVideo(id: string) {
    setActiveVideoIds((prev) => ({ ...prev, [id]: true }));
  }

  return (
    <section className="py-20 md:py-28 bg-white text-[#20262C] border-t border-[#20262C]/10">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <FadeUp className="max-w-2xl mb-12">
          <p className="eyebrow-light mb-3">EM VÍDEO</p>
          <h2 className="text-[#20262C]">Veja os depoimentos em vídeo</h2>
        </FadeUp>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleVideos.map((video) => {
            const isPlaying = Boolean(activeVideoIds[video.id]);

            return (
              <div
                key={video.id}
                className="relative aspect-video w-full rounded-[16px] overflow-hidden bg-[#20262C] border border-[#20262C]/10"
              >
                {isPlaying ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => activateVideo(video.id)}
                    aria-label={`Reproduzir ${video.title}`}
                    className="group relative w-full h-full block text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20262C]"
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                      alt={video.title}
                      width={480}
                      height={360}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-[#20262C]/35 group-hover:bg-[#20262C]/25 transition-colors flex items-center justify-center"
                    >
                      <span className="w-16 h-16 rounded-full bg-white text-[#20262C] flex items-center justify-center shadow-lg transition-transform duration-200 group-hover:scale-110">
                        <Play className="w-7 h-7 fill-[#20262C] ml-0.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {!showAll && videoTestimonials.length > 6 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="inline-flex items-center justify-center bg-[#20262C] text-white font-bold text-base px-7 min-h-[48px] rounded-[12px] whitespace-nowrap transition-all duration-200 hover:bg-[#303942] hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#20262C]"
            >
              Ver mais depoimentos
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
