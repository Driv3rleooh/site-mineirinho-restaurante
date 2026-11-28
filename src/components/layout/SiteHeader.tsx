import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Cardápio", href: "#cardapio" },
  { label: "Contato", href: "#contato" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-espresso/85 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex flex-col leading-none text-cream">
          <span className="font-serif text-2xl font-bold tracking-wide">Mineirinho</span>
          <span className="mt-1 text-[0.65rem] uppercase tracking-[0.35em] text-gold">Restaurante</span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex" aria-label="Principal">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm uppercase tracking-widest text-cream/80 transition-colors hover:text-gold">
              {item.label}
            </a>
          ))}
          <a href="#contato" className="rounded-sm border border-gold px-5 py-2 text-sm uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-espresso">
            Reservar
          </a>
        </nav>

        <button
          type="button"
          className="text-cream md:hidden"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open && (
        <nav className="border-t border-cream/10 bg-espresso px-6 pb-6 md:hidden" aria-label="Menu móvel">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block py-3 text-sm uppercase tracking-widest text-cream/80 hover:text-gold">
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
