import { Clock, MapPin, Phone } from "lucide-react";

export function SiteFooter() {
  return (
    <footer id="contato" className="bg-espresso text-cream">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-serif text-2xl font-bold">Mineirinho</p>
          <p className="mt-1 text-xs uppercase tracking-[0.35em] text-gold">Restaurante</p>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/70">
            O sabor de Minas Gerais servido com carinho, no coração de Pinhais.
          </p>
        </div>
        <div className="space-y-4 text-sm text-cream/80">
          <h3 className="font-serif text-lg text-cream">Visite-nos</h3>
          <p className="flex items-start gap-3"><MapPin className="mt-0.5 size-4 shrink-0 text-gold" />Pinhais - PR</p>
          <p className="flex items-start gap-3"><Phone className="mt-0.5 size-4 shrink-0 text-gold" />Telefone em breve</p>
        </div>
        <div className="space-y-4 text-sm text-cream/80">
          <h3 className="font-serif text-lg text-cream">Horários</h3>
          <p className="flex items-start gap-3"><Clock className="mt-0.5 size-4 shrink-0 text-gold" />Horários em breve</p>
        </div>
      </div>
      <div className="border-t border-cream/10 py-6 text-center text-xs text-cream/50">
        © {new Date().getFullYear()} Mineirinho Restaurante. Todos os direitos reservados.
      </div>
    </footer>
  );
}
