"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuthStore } from "@/lib/authStore";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "À Propos", href: "#about" },
  { label: "Galerie", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const { token, logout } = useAuthStore();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const authToken = localStorage.getItem('token');
    setIsLoggedIn(!!authToken);
  }, [token]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Detect active section
      const sections = ["services", "about", "gallery", "contact"];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
          isScrolled
            ? "py-2"
            : "py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between rounded-full transition-all duration-500 ${
            isScrolled
              ? "bg-white/90 backdrop-blur-xl shadow-lg px-6 py-2 border border-gray-100"
              : "bg-transparent px-2 py-2"
          }`}>
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <svg viewBox="0 0 140 50" className="w-32 h-12 transition-transform duration-300 group-hover:scale-105">
                  <text x="5" y="24" fill="#000" fontSize="20" fontFamily="cursive" fontStyle="italic" className="font-bold">AM</text>
                  <text x="5" y="42" fill="#000" fontSize="18" fontFamily="cursive">Clean</text>
                  <text x="70" y="42" fill="#666" fontSize="12" fontFamily="sans-serif" letterSpacing="1">services</text>
                </svg>
              </div>
            </Link>

            {/* Desktop Navigation - Pill style */}
            <div className="hidden md:flex items-center gap-1 bg-gray-50/80 rounded-full p-1.5">
              {navLinks.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className={`relative px-5 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
                      isActive
                        ? "bg-black text-white"
                        : "text-gray-600 hover:text-black hover:bg-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>

            {/* Contact pill - Desktop */}
            <div className="hidden md:flex items-center gap-3">
              <a href="tel:+21650770176" className="flex items-center gap-2 text-sm text-gray-600 hover:text-black transition-colors">
                <span className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs">📞</span>
                <span className="font-medium">50 770 176</span>
              </a>
              {isLoggedIn ? (
                <div className="flex items-center gap-2">
                  <Link href="/admin" className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-full hover:bg-amber-700 transition-colors font-medium text-sm">
                    <span>⚙️</span>
                    <span>Admin</span>
                  </Link>
                  <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-black rounded-full hover:bg-gray-300 transition-colors font-medium text-sm">
                    <span>👋</span>
                    <span>Déco</span>
                  </button>
                </div>
              ) : (
                <Link href="/login" className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors font-medium text-sm">
                  <span>🔐</span>
                  <span>Login</span>
                </Link>
              )}
            </div>

            {/* Mobile Menu Button - Animated */}
            <button
              className="md:hidden relative w-10 h-10 rounded-full bg-gray-100 hover:bg-black hover:text-white transition-all duration-300 flex items-center justify-center group"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Menu"
            >
              <div className="flex flex-col items-center justify-center gap-1.5">
                <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? "rotate-45 translate-y-2" : ""}`} />
                <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? "opacity-0 scale-0" : ""}`} />
                <span className={`block w-5 h-0.5 bg-current transition-all duration-300 ${isMobileMenuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu - Full screen overlay */}
      <div className={`fixed inset-0 z-40 transition-all duration-500 ${isMobileMenuOpen ? "visible" : "invisible"}`}>
        {/* Backdrop */}
        <div
          className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-300 ${isMobileMenuOpen ? "opacity-100" : "opacity-0"}`}
          onClick={() => setIsMobileMenuOpen(false)}
        />

        {/* Menu panel */}
        <div className={`absolute top-20 left-4 right-4 bg-white rounded-3xl shadow-2xl overflow-hidden transition-all duration-500 transform ${
          isMobileMenuOpen ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"
        }`}>
          <div className="p-6">
            {/* Nav links */}
            <div className="space-y-2">
              {navLinks.map((item, index) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="group flex items-center justify-between p-4 rounded-2xl hover:bg-gray-50 transition-all"
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <span className="font-semibold text-lg text-gray-800 group-hover:text-black group-hover:translate-x-2 transition-all">
                    {item.label}
                  </span>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-black group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
            </div>

            {/* Contact info */}
            <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
              <div className="flex gap-3">
                <a href="tel:+21650770176" className="flex-1 flex items-center justify-center gap-2 py-4 bg-black text-white rounded-2xl font-medium hover:bg-gray-800 transition-colors">
                  <span>📞</span> Appeler
                </a>
                <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="flex-1 flex items-center justify-center gap-2 py-4 bg-gray-100 text-black rounded-2xl font-medium hover:bg-gray-200 transition-colors">
                  <span>✉️</span> Contact
                </a>
              </div>
              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-center py-3 bg-blue-600 text-white rounded-2xl font-medium hover:bg-blue-700 transition-colors"
              >
                🔐 Admin Login
              </Link>
              {isLoggedIn && (
                <button
                  onClick={() => {
                    handleLogout();
                  }}
                  className="w-full flex items-center justify-center py-3 bg-gray-200 text-black rounded-2xl font-medium hover:bg-gray-300 transition-colors"
                >
                  👋 Déconnexion
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

