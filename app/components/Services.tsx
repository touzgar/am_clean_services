"use client";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    title: "Cristallisation des Sols",
    description: "Traitement professionnel pour redonner à vos sols en marbre et pierre naturelle leur brillance d'origine.",
    icon: "✨",
    features: ["Marbre & Granit", "Brillance miroir", "Protection longue durée"],
    number: "01",
  },
  {
    title: "Ponçage des Sols",
    description: "Élimination des rayures et imperfections pour une surface parfaitement lisse et uniforme.",
    icon: "◇",
    features: ["Élimination rayures", "Surface uniforme", "Finition professionnelle"],
    number: "02",
  },
  {
    title: "Lustrage",
    description: "Finition haute brillance pour des sols qui reflètent la lumière comme un miroir.",
    icon: "💎",
    features: ["Effet miroir", "Protection durable", "Éclat incomparable"],
    number: "03",
  },
  {
    title: "Nettoyage Profond",
    description: "Nettoyage en profondeur pour éliminer toutes les taches et saletés incrustées.",
    icon: "🧹",
    features: ["Anti-taches", "Désinfection", "Fraîcheur garantie"],
    number: "04",
  },
  {
    title: "Entretien Régulier",
    description: "Programme d'entretien pour maintenir vos sols en parfait état toute l'année.",
    icon: "🔄",
    features: ["Visite régulière", "Maintenance préventive", "Tarifs avantageux"],
    number: "05",
  },
  {
    title: "Service Commercial",
    description: "Solutions adaptées aux entreprises, hôtels, restaurants et espaces commerciaux.",
    icon: "🏢",
    features: ["Grandes surfaces", "Horaires flexibles", "Devis personnalisé"],
    number: "06",
  },
];

export default function Services() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards((prev) => [...prev, index]);
          }
        });
      },
      { threshold: 0.2, rootMargin: '0px 0px -100px 0px' }
    );

    const cards = sectionRef.current?.querySelectorAll('[data-index]');
    cards?.forEach((card) => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gray-50 -skew-x-12 origin-top-right" />
      <div className="absolute bottom-20 left-10 w-40 h-40 border border-black/5 rounded-full" />
      <div className="absolute top-40 right-20 w-20 h-20 bg-black/5 rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <span className="inline-block px-4 py-2 bg-black text-white text-sm font-medium rounded-full mb-6">
              Nos Services
            </span>
            <h2 className="text-5xl md:text-6xl font-bold text-black leading-tight">
              Solutions de<br />
              <span className="text-shimmer">Cristallisation</span><br />
              Professionnelles
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
              Experts en cristallisation et entretien des sols, nous transformons vos espaces avec précision et excellence. Chaque projet est unique.
            </p>
          </div>
        </div>

        {/* Services grid - innovative bento style */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <div
              key={service.title}
              data-index={index}
              className={`group relative bg-white border border-gray-100 rounded-3xl p-8 overflow-hidden transition-all duration-700 hover:border-black hover:shadow-2xl ${
                visibleCards.includes(index) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Number watermark */}
              <span className="absolute -top-4 -right-4 text-[120px] font-bold text-gray-50 group-hover:text-gray-100 transition-colors duration-500 select-none leading-none">
                {service.number}
              </span>

              {/* Content */}
              <div className="relative z-10">
                {/* Icon with animated background */}
                <div className="relative w-16 h-16 mb-6">
                  <div className="absolute inset-0 bg-black/5 rounded-2xl rotate-6 group-hover:rotate-12 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-white border border-gray-100 rounded-2xl flex items-center justify-center text-3xl group-hover:border-black transition-colors duration-300">
                    {service.icon}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-black mb-3 group-hover:translate-x-2 transition-transform duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features as tags */}
                <div className="flex flex-wrap gap-2">
                  {service.features.map((feature) => (
                    <span
                      key={feature}
                      className="px-3 py-1 bg-gray-50 text-gray-600 text-xs rounded-full group-hover:bg-black group-hover:text-white transition-colors duration-300"
                    >
                      {feature}
                    </span>
                  ))}
                </div>

                {/* Arrow */}
                <div className="mt-6 pt-6 border-t border-gray-100 group-hover:border-gray-200 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-400 group-hover:text-black transition-colors">
                      Découvrir
                    </span>
                    <div className="w-10 h-10 rounded-full bg-gray-50 group-hover:bg-black flex items-center justify-center transition-all duration-300">
                      <svg className="w-5 h-5 text-gray-400 group-hover:text-white group-hover:translate-x-1 transition-all duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>

              {/* Hover shine effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 shine-effect pointer-events-none transition-opacity duration-300" />
            </div>
          ))}
        </div>

        {/* Bottom CTA - innovative design */}
        <div className="mt-24 relative">
          <div className="bg-black rounded-3xl p-12 md:p-16 overflow-hidden relative">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Besoin d&apos;un service personnalisé?
                </h3>
                <p className="text-gray-400 text-lg">
                  Contactez-nous pour un devis gratuit et sans engagement.
                </p>
              </div>
              <a
                href="#contact"
                className="group flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-colors"
              >
                <span>Contactez-nous</span>
                <div className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

