"use client";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Hero() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      {/* Animated geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large morphing blob */}
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-gray-100 blob opacity-60" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] bg-gray-50 blob opacity-40" style={{ animationDelay: '-5s' }} />

        {/* Floating geometric shapes */}
        <div className="absolute top-20 left-[10%] w-20 h-20 border-2 border-black/10 rounded-full animate-float" />
        <div className="absolute top-40 right-[15%] w-16 h-16 border-2 border-black/10 rotate-45 animate-float-reverse" />
        <div className="absolute bottom-32 left-[20%] w-12 h-12 bg-black/5 rounded-lg animate-float" style={{ animationDelay: '-2s' }} />
        <div className="absolute bottom-40 right-[25%] w-24 h-24 border border-black/5 rounded-full animate-float-reverse" style={{ animationDelay: '-3s' }} />

        {/* Decorative lines */}
        <svg className="absolute top-0 left-0 w-full h-full opacity-[0.03]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#000" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text Content */}
          <div className={`text-left ${mounted ? 'animate-slideInLeft' : 'opacity-0'}`}>
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm font-medium mb-8">
              <span className="w-2 h-2 bg-white rounded-full animate-pulse" />
              Service Professionnel en Tunisie
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-6 tracking-tight leading-[1.1]">
              <span className="block overflow-hidden">
                <span className={`block ${mounted ? 'animate-textReveal' : ''}`}>Cristallisation</span>
              </span>
              <span className="block overflow-hidden">
                <span className={`block ${mounted ? 'animate-textReveal' : ''}`} style={{ animationDelay: '0.2s' }}>des Sols</span>
              </span>
              <span className="block mt-2 overflow-hidden">
                <span className={`elegant-text text-4xl md:text-5xl ${mounted ? 'animate-textReveal' : ''}`} style={{ animationDelay: '0.4s' }}>Excellence & Brillance</span>
              </span>
            </h1>

            <p className={`text-xl text-gray-600 mb-10 max-w-xl leading-relaxed ${mounted ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.6s' }}>
              Redonnez à vos sols leur éclat d&apos;origine avec notre service professionnel de nettoyage et cristallisation à domicile.
            </p>

            {/* CTA Buttons */}
            <div className={`flex flex-col sm:flex-row gap-4 ${mounted ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '0.8s' }}>
              <Link href="#contact" className="btn-primary group inline-flex items-center gap-3">
                <span>Contactez-nous</span>
                <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link href="#services" className="btn-outline">Nos Services</Link>
            </div>

            {/* Quick Contact */}
            <div className={`mt-10 flex flex-wrap gap-6 ${mounted ? 'animate-fadeInUp' : 'opacity-0'}`} style={{ animationDelay: '1s' }}>
              <a href="tel:+21650770176" className="group flex items-center gap-3 text-gray-600 hover:text-black transition-colors">
                <span className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">📞</span>
                <span className="font-semibold">50 770 176</span>
              </a>
              <a href="tel:+21657246916" className="group flex items-center gap-3 text-gray-600 hover:text-black transition-colors">
                <span className="w-10 h-10 rounded-full bg-black/5 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">📞</span>
                <span className="font-semibold">57 246 916</span>
              </a>
            </div>
          </div>

          {/* Right: Visual Element */}
          <div className={`relative ${mounted ? 'animate-slideInRight' : 'opacity-0'}`}>
            {/* Main visual card */}
            <div className="relative bg-gray-50 rounded-3xl p-8 overflow-hidden shadow-2xl">
              {/* Decorative corner */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-black rounded-bl-[100px]" />

              {/* Logo display */}
              <div className="relative z-10 py-12">
                <svg viewBox="0 0 280 140" className="w-full h-auto max-w-xs mx-auto">
                  <defs>
                    <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#000000" />
                      <stop offset="100%" stopColor="#333333" />
                    </linearGradient>
                  </defs>
                  <text x="20" y="60" fill="url(#heroGradient)" fontSize="52" fontFamily="cursive" fontStyle="italic" className="animate-float">AM</text>
                  <text x="20" y="110" fill="url(#heroGradient)" fontSize="48" fontFamily="cursive">Clean</text>
                  <text x="155" y="110" fill="#666666" fontSize="22" fontFamily="sans-serif" letterSpacing="3">services</text>
                </svg>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200">
                {[
                  { number: "500+", label: "Clients" },
                  { number: "10+", label: "Années" },
                  { number: "100%", label: "Satisfaction" },
                ].map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="text-2xl font-bold text-black">{stat.number}</div>
                    <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* Shine effect overlay */}
              <div className="absolute inset-0 shine-effect pointer-events-none" />
            </div>

            {/* Floating badges */}
            <div className="absolute -left-6 top-1/4 glass rounded-2xl px-4 py-3 shadow-lg animate-float">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✨</span>
                <div>
                  <div className="font-semibold text-sm">Brillance Garantie</div>
                  <div className="text-xs text-gray-500">Résultats Pro</div>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 bottom-1/4 glass rounded-2xl px-4 py-3 shadow-lg animate-float-reverse">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🏠</span>
                <div>
                  <div className="font-semibold text-sm">Service à Domicile</div>
                  <div className="text-xs text-gray-500">Cité El Khadhra</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex flex-col items-center gap-2 text-gray-400">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-300 flex justify-center pt-2">
            <div className="w-1 h-3 bg-black rounded-full animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}

