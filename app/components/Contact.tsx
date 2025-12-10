"use client";
import { useState, useEffect, useRef } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [isVisible, setIsVisible] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.2 });
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Bonjour AM Clean Services!\n\nNom: ${formData.name}\nTéléphone: ${formData.phone}\nEmail: ${formData.email}\nService: ${formData.service}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/21650770176?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <section id="contact" ref={sectionRef} className="py-32 bg-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-black rounded-l-[100px]" />
        <div className="absolute bottom-20 left-20 w-60 h-60 border border-gray-200 rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left side - Content */}
          <div className={`lg:col-span-5 ${isVisible ? 'animate-slideInLeft' : 'opacity-0'}`}>
            <span className="inline-block px-4 py-2 bg-white border border-gray-200 rounded-full text-sm font-medium text-gray-600 mb-8">
              Contactez-nous
            </span>

            <h2 className="text-5xl md:text-6xl font-bold text-black leading-tight mb-6">
              Parlons de<br />
              votre <span className="relative inline-block">
                projet
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 100 12" fill="none">
                  <path d="M2 10C25 2 75 2 98 10" stroke="black" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </span>
            </h2>

            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              Devis gratuit sous 24h. Nous vous accompagnons dans la transformation de vos espaces.
            </p>

            {/* Contact cards - Stacked design */}
            <div className="space-y-4">
              {[
                { icon: "📞", label: "Téléphones", value: "50 770 176 / 57 246 916", href: "tel:+21650770176" },
                { icon: "✉️", label: "Email", value: "amcleanservices06@gmail.com", href: "mailto:amcleanservices06@gmail.com" },
                { icon: "📍", label: "Adresse", value: "Cité El Khadhra, Tunisia", href: "#" },
              ].map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="group flex items-center gap-5 p-5 bg-white rounded-2xl border border-gray-100 hover:border-black hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 flex items-center justify-center text-2xl group-hover:bg-black group-hover:scale-110 transition-all duration-300">
                    <span className="group-hover:scale-110 transition-transform">{item.icon}</span>
                  </div>
                  <div>
                    <div className="text-gray-400 text-sm uppercase tracking-wider">{item.label}</div>
                    <div className="text-black font-semibold group-hover:translate-x-1 transition-transform">{item.value}</div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social Media - Pill design */}
            <div className="flex gap-4 mt-8">
              <a
                href="https://www.facebook.com/profile.php?id=61555985104044"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-6 py-4 rounded-full bg-black text-white font-semibold hover:bg-gray-800 hover:scale-105 transition-all"
              >
                <span className="text-xl group-hover:scale-125 transition-transform">📘</span>
                Facebook
              </a>
              <a
                href="https://www.instagram.com/amclean.services"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-6 py-4 rounded-full bg-white border-2 border-black text-black font-semibold hover:bg-black hover:text-white transition-all"
              >
                <span className="text-xl group-hover:scale-125 transition-transform">📸</span>
                Instagram
              </a>
            </div>

            {/* Map with modern frame */}
            <div className="mt-8 rounded-3xl overflow-hidden border-2 border-gray-200 relative group">
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors z-10 pointer-events-none" />
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d12779.234567890123!2d10.1815!3d36.8365!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd337f5e7ef543%3A0x7a7b2b1b8c8c8c8c!2sCit%C3%A9%20El%20Khadhra%2C%20Tunis%2C%20Tunisia!5e0!3m2!1sen!2s!4v1234567890123"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                className="grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>

          {/* Right side - Form */}
          <div className={`lg:col-span-7 ${isVisible ? 'animate-slideInRight' : 'opacity-0'}`}>
            <div className="bg-white rounded-[40px] p-10 md:p-12 shadow-2xl border border-gray-100 relative overflow-hidden">
              {/* Corner decoration */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-black rounded-bl-[80px]" />

              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-full bg-black text-white flex items-center justify-center text-xl">💬</div>
                  <div>
                    <h3 className="text-2xl font-bold text-black">Contactez-nous</h3>
                    <p className="text-gray-500 text-sm">Réponse garantie sous 24h</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { name: "name", label: "Votre Nom", type: "text", placeholder: "Jean Dupont" },
                      { name: "phone", label: "Téléphone", type: "tel", placeholder: "+216 XX XXX XXX" },
                    ].map((field) => (
                      <div key={field.name} className="relative">
                        <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                          focusedField === field.name || formData[field.name as keyof typeof formData]
                            ? '-top-2 text-xs bg-white px-2 text-black font-medium'
                            : 'top-4 text-gray-400'
                        }`}>
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          required
                          value={formData[field.name as keyof typeof formData]}
                          onChange={(e) => setFormData({ ...formData, [field.name]: e.target.value })}
                          onFocus={() => setFocusedField(field.name)}
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-4 py-4 rounded-2xl bg-gray-50 border-2 border-gray-100 text-black focus:outline-none focus:border-black focus:bg-white transition-all"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="relative">
                    <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focusedField === 'email' || formData.email
                        ? '-top-2 text-xs bg-white px-2 text-black font-medium'
                        : 'top-4 text-gray-400'
                    }`}>
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      onFocus={() => setFocusedField('email')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-4 rounded-2xl bg-gray-50 border-2 border-gray-100 text-black focus:outline-none focus:border-black focus:bg-white transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-600 mb-3 font-medium text-sm">Service Souhaité</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {["Cristallisation", "Ponçage", "Lustrage", "Nettoyage", "Entretien", "Commercial"].map((service) => (
                        <button
                          type="button"
                          key={service}
                          onClick={() => setFormData({ ...formData, service })}
                          className={`px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                            formData.service === service
                              ? 'bg-black text-white'
                              : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-100'
                          }`}
                        >
                          {service}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <label className={`absolute left-4 transition-all duration-300 pointer-events-none ${
                      focusedField === 'message' || formData.message
                        ? '-top-2 text-xs bg-white px-2 text-black font-medium z-10'
                        : 'top-4 text-gray-400'
                    }`}>
                      Votre Message
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      onFocus={() => setFocusedField('message')}
                      onBlur={() => setFocusedField(null)}
                      className="w-full px-4 py-4 rounded-2xl bg-gray-50 border-2 border-gray-100 text-black focus:outline-none focus:border-black focus:bg-white transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group w-full py-5 rounded-2xl bg-black text-white font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:scale-[1.02] flex items-center justify-center gap-3"
                  >
                    <span>Envoyer via WhatsApp</span>
                    <span className="text-2xl group-hover:scale-125 transition-transform">💬</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

