
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { getWhatsAppUrl } from "@/lib/whatsapp";

const navItems = [
  { label: "Beranda", href: "/" },
  { label: "Layanan", href: "/layanan" },
  { label: "Paket", href: "/#paket" },
  { label: "Tentang Kami", href: "/#tentang" },
  { label: "Cakupan Wilayah", href: "/#wilayah" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const whatsappUrl = getWhatsAppUrl(
    "Halo Aura Madani Care, saya ingin menanyakan informasi layanan homecare."
  );

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  const renderContactButton = (className) => {
    if (whatsappUrl) {
      return (
        <a
          className={className}
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Hubungi Kami
        </a>
      );
    }

    return (
      <button
        type="button"
        className={className}
        disabled
        title="Nomor WhatsApp belum dikonfigurasi"
      >
        Hubungi Kami
      </button>
    );
  };

  return (
    <header className="header">
      <div className="container header-inner">
        <Link
          href="/"
          className="wordmark"
          aria-label="Aura Madani Care, beranda"
          onClick={closeMenu}
        >
          <img
            className="header-logo"
            src="/images/brand/Log-Navbar.webp"
            alt="Aura Madani Care — Layanan Homecare di Rumah"
            width="260"
            height="87"
            fetchPriority="high"
          />
        </Link>

        <nav
          className="nav"
          aria-label="Navigasi utama"
        >
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={
                pathname === item.href ? "page" : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {renderContactButton(
          "btn btn-primary header-cta"
        )}

        <button
          type="button"
          className={`mobile-menu ${
            menuOpen ? "active" : ""
          }`}
          aria-label={
            menuOpen
              ? "Tutup menu navigasi"
              : "Buka menu navigasi"
          }
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((previous) => !previous)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav ${
          menuOpen ? "open" : ""
        }`}
        aria-label="Navigasi perangkat mobile"
        aria-hidden={!menuOpen}
      >
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            {item.label}
          </Link>
        ))}

        {whatsappUrl && (
          <a
            className="btn btn-primary mobile-nav-cta"
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={menuOpen ? 0 : -1}
            onClick={closeMenu}
          >
            Hubungi Kami
          </a>
        )}
      </nav>
    </header>
  );
}
