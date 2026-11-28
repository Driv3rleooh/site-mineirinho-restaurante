import { createFileRoute } from "@tanstack/react-router";
import heroImage from "../assets/hero-mineirinho.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mineirinho Restaurante | Comida mineira em Pinhais - PR" },
      { name: "description", content: "Culinária mineira autêntica, feita no fogão a lenha, num ambiente rústico e acolhedor em Pinhais - PR." },
      { property: "og:title", content: "Mineirinho Restaurante" },
      { property: "og:description", content: "Culinária mineira autêntica em Pinhais - PR." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <section id="inicio" className="relative flex min-h-screen items-center overflow-hidden">
      <img
        src={heroImage}
        alt="Mesa rústica com feijão tropeiro, pão de queijo e fogão a lenha ao fundo"
        width={1920}
        height={1088}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-16 pt-32">
        <div className="max-w-2xl text-cream">
          <p className="flex items-center gap-3 text-xs uppercase tracking-[0.4em] text-gold">
            <span className="h-px w-10 bg-gold" />
            Pinhais · Paraná
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-tight md:text-7xl">
            O sabor de Minas, <em className="font-medium text-gold">feito com afeto</em>
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-cream/85">
            Comida mineira de verdade, preparada no fogão a lenha e servida num ambiente rústico, acolhedor e sofisticado.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#cardapio" className="rounded-sm bg-accent px-8 py-4 text-sm uppercase tracking-widest text-accent-foreground shadow-warm transition-opacity hover:opacity-90">
              Ver cardápio
            </a>
            <a href="#contato" className="rounded-sm border border-cream/60 px-8 py-4 text-sm uppercase tracking-widest text-cream transition-colors hover:bg-cream hover:text-espresso">
              Como chegar
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
