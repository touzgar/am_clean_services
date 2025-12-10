"use client";

const testimonials = [
  {
    name: "Ahmed Ben Ali",
    role: "Propriétaire",
    content: "Un travail exceptionnel sur mon sol en marbre. L'équipe d'AM Clean Services a redonné vie à mon entrée. Résultat impeccable, je recommande vivement!",
    rating: 5,
  },
  {
    name: "Fatma Trabelsi",
    role: "Directrice d'Hôtel",
    content: "Nous faisons appel à AM Clean Services pour l'entretien de notre hall d'entrée. Professionnalisme et résultats toujours au rendez-vous.",
    rating: 5,
  },
  {
    name: "Mohamed Karim",
    role: "Gérant de Restaurant",
    content: "La cristallisation de notre sol a complètement transformé l'ambiance du restaurant. Nos clients remarquent la différence. Merci AM Clean!",
    rating: 5,
  },
  {
    name: "Sonia Mejri",
    role: "Propriétaire",
    content: "Service rapide et efficace. Mon sol en granit brille comme au premier jour. Équipe ponctuelle et très professionnelle.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-[#0a0a0a] overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-3xl opacity-10" style={{ background: "radial-gradient(circle, #d4af37 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-20">
          <span className="text-[#d4af37] font-semibold uppercase tracking-[0.3em] text-sm">Témoignages</span>
          <h2 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            Ce Que Disent <span className="gold-text">Nos Clients</span>
          </h2>
          <p className="mt-6 text-xl text-gray-400 max-w-2xl mx-auto">
            La satisfaction de nos clients est notre plus grande fierté.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.name}
              className="luxury-card rounded-2xl p-8 group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Quote mark */}
              <div className="text-6xl font-serif leading-none mb-4 text-[#d4af37]/20 group-hover:text-[#d4af37]/50 transition-colors">&ldquo;</div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-[#d4af37] text-lg">★</span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-300 text-lg leading-relaxed mb-8">
                {testimonial.content}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center text-[#0a0a0a] font-bold text-lg" style={{ background: "linear-gradient(135deg, #d4af37, #f4d03f)" }}>
                  {testimonial.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-bold text-white group-hover:text-[#d4af37] transition-colors">{testimonial.name}</div>
                  <div className="text-gray-500 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Rating summary */}
        <div className="mt-20 text-center">
          <div className="inline-flex items-center gap-6 rounded-full px-10 py-6 gold-border gold-glow" style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.1), rgba(20,20,20,0.9))" }}>
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-[#d4af37] text-2xl">★</span>
              ))}
            </div>
            <div className="text-left">
              <div className="text-3xl font-bold text-white">5.0/5</div>
              <div className="text-[#d4af37]/70 text-sm">Satisfaction Client</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

