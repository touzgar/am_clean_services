"use client";
import { useEffect, useRef, useState } from "react";

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const [counts, setCounts] = useState({ clients: 0, years: 0, satisfaction: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Animate counters
          const duration = 2000;
          const steps = 60;
          const interval = duration / steps;
          let step = 0;
          const timer = setInterval(() => {
            step++;
            const progress = step / steps;
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCounts({
              clients: Math.round(500 * easeOut),
              years: Math.round(10 * easeOut),
              satisfaction: Math.round(100 * easeOut),
            });
            if (step >= steps) clearInterval(timer);
          }, interval);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="py-32 bg-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-black/10 to-transparent" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-white rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top badge */}
        <div className={`text-center mb-16 ${isVisible ? 'animate-fadeInUp' : 'opacity-0'}`}>
          <span className="inline-block px-6 py-3 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600 shadow-sm">
            Pourquoi Nous Choisir ?
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left side - Visual */}
          <div className={`lg:col-span-5 relative ${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
            <div className="relative">
              {/* Main card */}
              <div className="bg-white rounded-[40px] p-10 shadow-2xl relative overflow-hidden">
                {/* Corner decoration */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-black rounded-bl-[60px]" />

                {/* Logo */}
                <div className="relative z-10 py-8">
                  <svg viewBox="0 0 200 100" className="w-full max-w-[200px] mx-auto h-auto">
                    <text x="20" y="45" fill="#000" fontSize="36" fontFamily="cursive" fontStyle="italic">AM</text>
                    <text x="20" y="80" fill="#000" fontSize="32" fontFamily="cursive">Clean</text>
                    <text x="110" y="80" fill="#666666" fontSize="18" fontFamily="sans-serif" letterSpacing="2">services</text>
                  </svg>
                </div>

                {/* Info */}
                <div className="mt-6 pt-6 border-t border-gray-100 text-center">
                  <p className="text-black font-semibold">Cristallisation des Sols</p>
                  <p className="text-gray-500 text-sm mt-1">📍 Cité El Khadhra, Tunisia</p>
                </div>
              </div>

              {/* Floating elements */}
              <div className="absolute -bottom-8 -left-8 bg-black text-white px-6 py-5 rounded-3xl shadow-2xl animate-float">
                <div className="text-3xl font-bold">24h</div>
                <div className="text-white/70 text-sm">Réponse Garantie</div>
              </div>

              <div className="absolute -top-6 -right-6 bg-white border-2 border-black px-6 py-5 rounded-3xl shadow-xl animate-float-reverse">
                <div className="text-3xl font-bold text-black">⭐ 5.0</div>
                <div className="text-gray-500 text-sm">Avis Clients</div>
              </div>

              {/* Decorative circles */}
              <div className="absolute -z-10 -bottom-12 -right-12 w-40 h-40 border-2 border-dashed border-gray-200 rounded-full animate-rotate" style={{ animationDuration: '30s' }} />
            </div>
          </div>

          {/* Right side - Content */}
          <div className={`lg:col-span-7 ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black leading-tight">
              L&apos;Excellence dans<br />
              la <span className="relative inline-block">
                Cristallisation
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 200 12" fill="none">
                  <path d="M2 10C50 2 150 2 198 10" stroke="black" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
            </h2>

            <p className="mt-8 text-gray-600 text-xl leading-relaxed">
              AM Clean Services est votre partenaire de confiance pour tous vos travaux de cristallisation et d&apos;entretien des sols en Tunisie.
            </p>

            {/* Stats - Animated counters */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              {[
                { value: counts.clients, suffix: "+", label: "Clients" },
                { value: counts.years, suffix: "+", label: "Années" },
                { value: counts.satisfaction, suffix: "%", label: "Satisfaction" },
              ].map((stat, index) => (
                <div key={index} className="relative group">
                  <div className="bg-white rounded-2xl p-6 text-center border border-gray-100 group-hover:border-black transition-colors duration-300">
                    <div className="text-4xl md:text-5xl font-bold text-black">
                      {stat.value}{stat.suffix}
                    </div>
                    <div className="mt-2 text-gray-500 text-sm uppercase tracking-wider">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Values */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { icon: "💎", title: "Qualité", desc: "Matériaux premium" },
                { icon: "⏱️", title: "Ponctualité", desc: "Respect des délais" },
                { icon: "📋", title: "Transparence", desc: "Devis détaillé" },
              ].map((value, index) => (
                <div key={index} className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-black hover:shadow-lg transition-all duration-300 cursor-pointer">
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">{value.icon}</div>
                  <h4 className="font-bold text-black">{value.title}</h4>
                  <p className="text-gray-500 text-sm mt-1">{value.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
