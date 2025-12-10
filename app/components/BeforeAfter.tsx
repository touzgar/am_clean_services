"use client";
import { useState, useEffect, useRef } from "react";

const comparisons = [
  { id: 1, title: "Sol en Marbre", desc: "Transformation complète avec cristallisation", before: "#d0d0d0", after: "#ffffff" },
  { id: 2, title: "Carrelage Commercial", desc: "Nettoyage profond et lustrage", before: "#c8c8c8", after: "#f8f8f8" },
  { id: 3, title: "Pierre Naturelle", desc: "Restauration de l'éclat original", before: "#d5d5d5", after: "#fafafa" },
];

const processSteps = [
  { step: "01", title: "Diagnostic", desc: "Évaluation de l'état du sol", icon: "🔍" },
  { step: "02", title: "Préparation", desc: "Nettoyage et ponçage", icon: "🧹" },
  { step: "03", title: "Cristallisation", desc: "Application du traitement", icon: "✨" },
  { step: "04", title: "Finition", desc: "Lustrage et protection", icon: "💎" },
];

export default function BeforeAfter() {
  const [activeSliders, setActiveSliders] = useState<{ [key: number]: number }>({ 1: 50, 2: 50, 3: 50 });
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSliderChange = (id: number, value: number) => {
    setActiveSliders((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section id="gallery" ref={sectionRef} className="py-32 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-gray-50 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-gray-100 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header - Split design */}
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
              Glissez pour découvrir la transformation spectaculaire de nos cristallisations. Des résultats qui parlent d&apos;eux-mêmes.
            </p>
          </div>
        </div>

        {/* Before/After sliders - Innovative layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {comparisons.map((item, index) => (
            <div
              key={item.id}
              className={`relative group ${isVisible ? 'animate-scaleIn' : 'opacity-0'}`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative h-96 rounded-3xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200 group-hover:border-black transition-colors duration-500">
                {/* Before side */}
                <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: item.before }}>
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto rounded-full bg-white/30 flex items-center justify-center mb-4">
                      <span className="text-4xl opacity-50">◌</span>
                    </div>
                    <span className="inline-block px-4 py-2 bg-black/10 rounded-full text-sm uppercase tracking-[0.15em] font-medium text-gray-600">
                      Avant
                    </span>
                  </div>
                </div>

                {/* After side with shine */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{ backgroundColor: item.after, clipPath: `inset(0 ${100 - activeSliders[item.id]}% 0 0)` }}
                >
                  <div className="absolute inset-0 shine-effect" />
                  <div className="text-center relative z-10">
                    <div className="w-20 h-20 mx-auto rounded-full bg-black/5 flex items-center justify-center mb-4">
                      <span className="text-4xl">✨</span>
                    </div>
                    <span className="inline-block px-4 py-2 bg-black rounded-full text-sm uppercase tracking-[0.15em] font-medium text-white">
                      Après
                    </span>
                  </div>
                </div>

                {/* Slider control */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-black to-transparent cursor-ew-resize z-20"
                  style={{ left: `${activeSliders[item.id]}%`, transform: "translateX(-50%)" }}
                >
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white shadow-2xl flex items-center justify-center border-4 border-black group-hover:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
                    </svg>
                  </div>
                </div>

                {/* Hidden range input */}
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={activeSliders[item.id]}
                  onChange={(e) => handleSliderChange(item.id, Number(e.target.value))}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                />
              </div>

              {/* Title card */}
              <div className="mt-6 p-6 bg-gray-50 rounded-2xl group-hover:bg-black group-hover:text-white transition-all duration-300">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="text-sm opacity-60 mt-1">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Process steps - Timeline design */}
        <div className={`mt-32 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.5s' }}>
          <div className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-black">Notre Processus</h3>
            <p className="text-gray-600 mt-4">4 étapes vers la perfection</p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2" />

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {processSteps.map((item, index) => (
                <div key={index} className="relative group">
                  {/* Connector dot */}
                  <div className="hidden md:block absolute top-1/2 left-1/2 w-4 h-4 bg-gray-200 rounded-full -translate-x-1/2 -translate-y-1/2 group-hover:bg-black transition-colors z-10" />

                  <div className="bg-white rounded-3xl p-8 border border-gray-100 group-hover:border-black group-hover:shadow-2xl transition-all duration-500 text-center">
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <div className="inline-block px-3 py-1 bg-gray-100 rounded-full text-xs font-bold text-gray-500 mb-4 group-hover:bg-black group-hover:text-white transition-colors">
                      ÉTAPE {item.step}
                    </div>
                    <h4 className="font-bold text-xl mb-2 text-black">{item.title}</h4>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

