'use client';

import { useState, useEffect, useRef } from 'react';

interface MediaItem {
  id: number;
  type: 'image' | 'video';
  url: string;
  created_at: string;
}

export default function AvantApresSection() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState<'all' | 'image' | 'video'>('all');
  const sectionRef = useRef<HTMLElement>(null);
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  const [lightbox, setLightbox] = useState<{ show: boolean; item: MediaItem | null }>({ show: false, item: null });
  const lightboxVideoRef = useRef<HTMLVideoElement>(null);
  
  // Pagination
  const itemsPerPage = 4;
  const filteredMedia = media.filter(m => filter === 'all' ? true : m.type === filter);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(filteredMedia.length / itemsPerPage);
  const paginatedMedia = filteredMedia.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    loadMedia();
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filter]);

  const loadMedia = async () => {
    try {
      const response = await fetch('/api/media');
      if (response.ok) {
        const data = await response.json();
        setMedia(data.media || []);
      }
    } catch (error) {
      console.error('Failed to load media:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="gallery" ref={sectionRef} className="py-32 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gray-100 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className={`grid lg:grid-cols-2 gap-12 mb-20 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <div>
            <span className="inline-block px-4 py-2 bg-black text-white text-sm font-medium rounded-full mb-6">
              Nos Résultats
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-black leading-tight">
              Avant &<br />
              <span className="relative inline-block">
                Après
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 120 12" fill="none">
                  <path d="M2 10C30 2 90 2 118 10" stroke="black" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-xl text-gray-600 leading-relaxed">
              {media.length === 0 
                ? "Téléchargez vos images et vidéos pour voir vos transformations ici."
                : "Découvrez la transformation spectaculaire de nos cristallisations. Des résultats qui parlent d'eux-mêmes."}
            </p>
          </div>
        </div>

        {/* Filter buttons */}
        {media.length > 0 && (
          <div className="flex gap-4 mb-8 justify-center">
            {(['all', 'image', 'video'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  filter === f
                    ? 'bg-black text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {f === 'all' ? '📸 Tous' : f === 'image' ? '🖼️ Images' : '🎬 Vidéos'}
              </button>
            ))}
          </div>
        )}

        {/* Media gallery */}
        <div>
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin">
                <div className="w-8 h-8 border-4 border-gray-200 border-t-black rounded-full" />
              </div>
              <p className="text-gray-500 mt-4">Chargement des médias...</p>
            </div>
          ) : media.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📸</div>
              <p className="text-gray-500 text-lg">Aucun média uploadé pour le moment.</p>
              <p className="text-gray-400 mt-2">Connectez-vous et uploadez vos images pour commencer.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {paginatedMedia.map((item, index) => (
                  <div
                    key={item.id}
                    className={`relative group rounded-3xl overflow-hidden border border-gray-200 transition-all duration-500 hover:border-black hover:shadow-2xl ${
                      isVisible ? 'animate-scaleIn' : 'opacity-0'
                    }`}
                    style={{ animationDelay: `${index * 150}ms` }}
                    onMouseEnter={() => {
                      if (item.type === 'video') {
                        const video = videoRefs.current[item.id];
                        if (video) {
                          video.currentTime = 0;
                          video.play().catch(err => console.log('Autoplay prevented:', err));
                        }
                      }
                    }}
                    onMouseLeave={() => {
                      if (item.type === 'video') {
                        const video = videoRefs.current[item.id];
                        if (video) {
                          video.pause();
                          video.currentTime = 0;
                        }
                      }
                    }}
                  >
                    {/* Media Container */}
                    <div className="relative h-80 w-full overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                      {item.type === 'image' ? (
                        <img
                          src={item.url}
                          alt="Transformation"
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      ) : (
                        <video
                          ref={(el) => {
                            if (el) videoRefs.current[item.id] = el;
                          }}
                          src={item.url}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                          muted
                          controls={false}
                        />
                      )}
                      
                      {/* Simple overlay on hover */}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                        <div className="text-white text-center">
                          <div className="text-4xl mb-2">✨</div>
                          <p className="text-sm font-semibold">Transformation</p>
                        </div>
                      </div>

                      {/* Media type badge */}
                      <div className="absolute top-4 right-4 bg-black/80 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-semibold">
                        {item.type === 'image' ? '🖼️ Image' : '🎬 Vidéo'}
                      </div>
                    </div>

                    {/* Info card */}
                    <div className="p-5 bg-white group-hover:bg-black transition-all duration-300 cursor-pointer" onClick={() => setLightbox({ show: true, item })}>
                      <p className="text-sm font-semibold text-gray-700 group-hover:text-white transition-colors">
                        {new Date(item.created_at).toLocaleDateString('fr-FR', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                      <p className="text-xs text-gray-500 group-hover:text-gray-300 mt-1 transition-colors">
                        {item.type === 'image' ? 'Image haute qualité' : 'Vidéo 30s max'}
                      </p>
                      <p className="text-xs text-gray-400 group-hover:text-amber-300 mt-2 transition-colors">🔍 Cliquer pour agrandir</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-12">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-6 py-2 bg-black text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition font-semibold"
                  >
                    ← Précédent
                  </button>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-gray-600 font-semibold">Page</span>
                    <div className="flex gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`w-10 h-10 rounded-lg font-bold transition-all ${
                            currentPage === page
                              ? 'bg-black text-white shadow-lg scale-110'
                              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                    </div>
                    <span className="text-gray-600 font-semibold">/ {totalPages}</span>
                  </div>

                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-6 py-2 bg-black text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition font-semibold"
                  >
                    Suivant →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox.show && lightbox.item && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setLightbox({ show: false, item: null })}>
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            {/* Close button */}
            <button
              onClick={() => setLightbox({ show: false, item: null })}
              className="absolute top-4 right-4 z-50 bg-white/90 hover:bg-white text-black rounded-full p-3 transition-all duration-300 hover:scale-110 font-bold text-lg"
            >
              ✕
            </button>

            {/* Content */}
            <div className="flex flex-col items-center justify-center">
              {lightbox.item.type === 'image' ? (
                <img
                  src={lightbox.item.url}
                  alt="Enlarged"
                  className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                />
              ) : (
                <video
                  ref={lightboxVideoRef}
                  src={lightbox.item.url}
                  controls
                  autoPlay
                  muted
                  className="max-w-full max-h-[80vh] object-contain rounded-lg shadow-2xl"
                />
              )}
              
              {/* Info */}
              <div className="mt-6 text-center text-white">
                <p className="text-sm font-semibold mb-2 text-amber-300">
                  {lightbox.item.type === 'image' ? '🖼️ Image' : '🎬 Vidéo'}
                </p>
                <p className="text-xs text-gray-400">
                  {new Date(lightbox.item.created_at).toLocaleDateString('fr-FR', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </p>
              </div>
            </div>

            {/* Navigation hints */}
            <div className="absolute bottom-4 left-4 text-white/60 text-sm">
              Appuyez sur Échap ou cliquez en dehors pour fermer
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
