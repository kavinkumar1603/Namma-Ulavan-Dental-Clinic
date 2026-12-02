"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { PRIMARY_NAV_LINKS } from "@/app/navigation/links";
import { APP_ROUTES } from "@/app/navigation/routes";

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  const handleScroll = useCallback(() => {
    setScrolled(window.scrollY > 20);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [handleScroll]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
    document.documentElement.classList.toggle("lenis-stopped", isOpen);

    return () => {
      document.body.style.overflow = "";
      document.documentElement.style.overflow = "";
      document.documentElement.classList.remove("lenis-stopped");
    };
  }, [isOpen]);

  const isDarkPage = pathname === "/" && !scrolled;
  const textColor = isDarkPage ? "text-white" : "text-slate-900";

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-100 transition-all duration-500 ${scrolled
            ? "bg-white/85 backdrop-blur-xl border-b border-slate-200/70 shadow-[0_8px_30px_rgb(13,34,34,0.06)] py-3.5"
            : "bg-transparent py-6"
          }`}
        aria-label="Primary navigation"
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          {/* Brand */}
          <Link href={APP_ROUTES.home} className="flex items-center gap-3 group" aria-label="Namma Ulavan Dental Clinic home">
            <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-slate-200/60 bg-white shadow-sm transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/clinic-logo.jpg"
                alt="Namma Ulavan Dental Clinic logo"
                fill
                sizes="44px"
                priority
                className="object-cover"
              />
            </div>
            <span className={`max-w-56 font-bold leading-tight ${isDarkPage ? "text-white" : "text-slate-900"}`}><span className="block text-sm md:text-base">Namma Ulavan Dental Clinic</span><span className={`block text-[10px] font-semibold md:text-xs ${isDarkPage ? "text-clinic-pale/90" : "text-clinic-accent"}`}>&amp; Advanced Implant Centre</span></span>
          </Link>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-9">
            <ul className="flex items-center space-x-8" role="list">
              {PRIMARY_NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative py-1 text-[12px] font-bold uppercase tracking-[0.15em] transition-colors hover:text-clinic-primary ${pathname === link.href ? "text-clinic-primary" : textColor
                      }`}
                    aria-current={pathname === link.href ? "page" : undefined}
                  >
                    {link.label}
                    {pathname === link.href && (
                      <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-clinic-primary" />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="tel:08248868169"
              className="inline-flex items-center gap-2 rounded-full bg-clinic-primary px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-clinic-accent hover:shadow-md"
            >
              Call 24/7
            </a>
          </div>


          {/* Mobile toggle */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <Menu className={textColor} size={28} />
          </button>
        </div>
      </nav>

      {/* Mobile menu – full-screen overlay */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`lg:hidden fixed inset-0 bg-clinic-dark z-110 transition-transform duration-500 ease-in-out ${isOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
          }`}
      >
        {/* Overlay header */}
        <div className="p-6 flex justify-between items-center border-b border-white/10">
          <Link href={APP_ROUTES.home} onClick={() => setIsOpen(false)} className="flex items-center gap-3">
            <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl border border-white/20 bg-white shadow-sm">
              <Image
                src="/clinic-logo.jpg"
                alt="Namma Ulavan Dental Clinic logo"
                fill
                sizes="40px"
                className="object-cover"
              />
            </div>
            <span className="max-w-60 font-bold leading-tight text-white"><span className="block text-base">Namma Ulavan Dental Clinic</span><span className="block text-xs font-semibold">&amp; Advanced Implant Centre</span></span>
          </Link>
          <button
            onClick={() => setIsOpen(false)}
            aria-label="Close navigation menu"
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="text-white" size={32} />
          </button>
        </div>

        {/* Overlay links */}
        <nav className="p-8 space-y-8" aria-label="Mobile navigation">
          {PRIMARY_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block text-3xl font-bold transition-colors hover:text-clinic-primary ${pathname === link.href ? "text-clinic-primary" : "text-white"
                }`}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <a href="tel:08248868169" className="block w-full bg-clinic-primary text-white text-center py-5 rounded-2xl text-xl font-bold" onClick={() => setIsOpen(false)}>Call 82488 68169</a>
        </nav>
      </div>
    </>
  );
};

export default Navbar;
