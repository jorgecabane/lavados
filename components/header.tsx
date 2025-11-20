"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold font-display text-primary">
              {siteConfig.name.split(" ")[0]}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link
              href="/"
              className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
            >
              Inicio
            </Link>
            <Link
              href="/servicios"
              className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
            >
              Servicios
            </Link>
            <Link
              href="/nosotros"
              className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
            >
              Nosotros
            </Link>
            <Link
              href="/contacto"
              className="text-sm font-medium text-gray-700 hover:text-primary transition-colors"
            >
              Contacto
            </Link>
            <Button asChild variant="primary" size="md">
              <Link href="/reservar">Reservar Ahora</Link>
            </Button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Inicio
            </Link>
            <Link
              href="/servicios"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Servicios
            </Link>
            <Link
              href="/nosotros"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Nosotros
            </Link>
            <Link
              href="/contacto"
              className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-primary"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contacto
            </Link>
            <Button asChild variant="primary" size="md" className="w-full mt-2">
              <Link href="/reservar" onClick={() => setMobileMenuOpen(false)}>
                Reservar Ahora
              </Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}

