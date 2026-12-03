"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  ["Tentang", "/#cerita"],
  ["Galeri", "/#gallery"],
  ["Kirim Foto", "/upload"],
  ["Reservasi", "/#reservasi"],
  ["Admin", "/admin"],
];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <div className="navShell">
      <div className="wrap topbar">
        <Link className="brand brandText" href="/" aria-label="GALAS NOCENK Angkatan 2000" onClick={() => setOpen(false)}><span>GALAS <b>NOCENK</b></span><small>ANGKATAN 2000</small></Link>
        <nav className="navlinks" aria-label="Navigasi utama">
          {links.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
        </nav>
        <Link className="button headerCta" href="/#reservasi" onClick={() => setOpen(false)}>Aku Ikut</Link>
        <button
          className="mobileMenuButton"
          type="button"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(value => !value)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
      {open && <nav className="mobileNav" id="mobile-navigation" aria-label="Navigasi mobile">
        {links.map(([label, href]) => <Link href={href} key={label} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="mobileNavCta" href="/#reservasi" onClick={() => setOpen(false)}>Aku Ikut</Link>
      </nav>}
    </div>
  );
}
