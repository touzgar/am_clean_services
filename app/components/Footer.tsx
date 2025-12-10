import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
      </div>

      {/* Top CTA Section */}
      <div className="relative z-10 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold mb-2">Prêt à transformer vos sols?</h3>
              <p className="text-gray-400">Contactez-nous pour un devis gratuit</p>
            </div>
            <Link
              href="#contact"
              className="group flex items-center gap-4 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all"
            >
              <span>Contactez-nous</span>
              <span className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center group-hover:translate-x-1 transition-transform">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <svg viewBox="0 0 200 60" className="w-40 h-auto mb-6">
              <text x="5" y="28" fill="#ffffff" fontSize="24" fontFamily="cursive" fontStyle="italic">AM</text>
              <text x="5" y="50" fill="#ffffff" fontSize="22" fontFamily="cursive">Clean</text>
              <text x="85" y="50" fill="#666666" fontSize="14" fontFamily="sans-serif" letterSpacing="2">services</text>
            </svg>
            <p className="text-gray-400 max-w-md leading-relaxed mb-8">
              Service professionnel de cristallisation et d&apos;entretien des sols à domicile en Tunisie.
              Excellence et brillance garanties.
            </p>

            {/* Contact pills */}
            <div className="flex flex-wrap gap-3">
              <a href="tel:+21650770176" className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm hover:bg-white/20 transition-colors">
                <span>📞</span> 50 770 176
              </a>
              <a href="tel:+21657246916" className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm hover:bg-white/20 transition-colors">
                <span>📞</span> 57 246 916
              </a>
              <a href="mailto:amcleanservices06@gmail.com" className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full text-sm hover:bg-white/20 transition-colors">
                <span>✉️</span> Email
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Navigation</h3>
            <ul className="space-y-4">
              {[
                { label: "Accueil", href: "#" },
                { label: "Services", href: "#services" },
                { label: "À Propos", href: "#about" },
                { label: "Galerie", href: "#gallery" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-px bg-white transition-all duration-300" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold mb-6 text-lg">Services</h3>
            <ul className="space-y-4">
              {[
                "Cristallisation",
                "Ponçage",
                "Lustrage",
                "Nettoyage Profond",
                "Service Commercial",
              ].map((service) => (
                <li key={service}>
                  <Link href="#services" className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-px bg-white transition-all duration-300" />
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm">
              © {new Date().getFullYear()} AM Clean Services. Tous droits réservés.
            </p>

            {/* Social */}
            <div className="flex items-center gap-4">
              <span className="text-gray-500 text-sm">Suivez-nous:</span>
              <a
                href="https://www.facebook.com/profile.php?id=61555985104044"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110"
              >
                <span className="text-sm font-bold">f</span>
              </a>
              <a
                href="https://www.instagram.com/amclean.services"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all hover:scale-110"
              >
                <span className="text-sm font-bold">ig</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

