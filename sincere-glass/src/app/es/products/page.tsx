import { Metadata } from "next";
import Link from "@/_i18n/es/components/LocalizedLink";
import Image from "next/image";
import { products } from "@/lib/products";
import { makeAlternates } from "@/lib/i18n";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
export const metadata: Metadata = {
  title: "Productos de Vidrio — Templado, Aislante, Laminado y Esmaltado",
  description: "Explore la gama completa de productos de Sincere Glass: vidrio templado, unidades de vidrio insulado (DVH), vidrio de seguridad laminado y vidrio esmaltado decorativo. Todos con certificación 3C.",
  openGraph: {
    title: "Productos de Vidrio Arquitectónico | Sincere Glass",
    description: "Gama completa de vidrio arquitectónico con certificación 3C fabricado en China.",
    url: "https://sincereglass.com/products"
  },
  alternates: makeAlternates("/products", "es")
};
export default function ProductsPage() {
  return <main>
      {/* Hero */}
      <section className="bg-brand-dark pt-28 pb-16 md:pt-32 md:pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="text-brand-accent text-sm font-semibold uppercase tracking-wider mb-3">Nuestros Productos</p>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white tracking-tight">
            Soluciones de Vidrio Arquitectónico
          </h1>
          <p className="mt-4 text-white/60 text-lg max-w-xl">
            Cada producto se fabrica internamente en nuestras dos fábricas en Hubei y cuenta con la certificación 3C de China.
          </p>
        </div>
      </section>

      {/* Product grid */}
      {/* SG-PRODUCT-VIDEO-SCHEMA-V1 production-video section */}
      <section className="py-16 md:py-20 bg-brand-dark border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center mb-10">
            <p className="text-xs text-brand-accent font-semibold uppercase tracking-wider mb-3">Dentro de nuestras instalaciones</p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-white">Nuestras líneas de producción</h2>
            <p className="mt-3 text-white/60 max-w-2xl mx-auto">Corte, rectificado de bordes y almacenamiento de producto terminado en nuestra fábrica de 20,000 m² en Wuhan.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <YouTubeEmbed videoId="YLkfJbK1XpA" title="Línea de corte de vidrio" aspectRatio="16/9" />
              <p className="mt-3 text-sm text-white/80 font-semibold">Línea de corte</p>
              <p className="text-xs text-white/50">Corte CNC y manual según las dimensiones del proyecto</p>
            </div>
            <div>
              <YouTubeEmbed videoId="1XwGWynxkJE" title="Línea de rectificado de bordes" aspectRatio="16/9" />
              <p className="mt-3 text-sm text-white/80 font-semibold">Línea de rectificado de bordes</p>
              <p className="text-xs text-white/50">Bordes con pulido de precisión antes del templado</p>
            </div>
            <div>
              <YouTubeEmbed videoId="SiFnUYgcjqQ" title="Almacén de producto terminado" aspectRatio="16/9" />
              <p className="mt-3 text-sm text-white/80 font-semibold">Almacén de producto terminado</p>
              <p className="text-xs text-white/50">Paneles preparados y embalados para envío mundial</p>
            </div>
          </div>
        </div>
      </section>
      <VideoSchema videoId="YLkfJbK1XpA" name="Glass cutting line" description="Línea de corte de vidrio arquitectónico en las instalaciones de 20.000 m² de Sincere Glass en Wuhan." uploadDate="2026-11-03" duration="PT20S" />
      <VideoSchema videoId="1XwGWynxkJE" name="Edge grinding line" description="Línea de rectificado y pulido de bordes de precisión en la fábrica de Sincere Glass en Wuhan." uploadDate="2026-11-03" duration="PT20S" />
      <VideoSchema videoId="SiFnUYgcjqQ" name="Finished-goods warehouse" description="Paneles de vidrio arquitectónico terminados, preparados para su envío en la fábrica de Sincere Glass en Wuhan." uploadDate="2026-11-03" duration="PT20S" />

      <section className="py-16 md:py-24 bg-brand-lighter">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {products.map(product => <Link key={product.slug} href={"/products/" + product.slug} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
                  <Image src={product.image} alt={product.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width:768px) 100vw, 50vw" />
                </div>
                <div className="p-6">
                  <h2 className="font-display text-xl font-bold text-brand-dark group-hover:text-brand-accent transition-colors">
                    {product.name}
                  </h2>
                  <p className="mt-2 text-brand-muted text-sm leading-relaxed">{product.tagline}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {product.specs.slice(0, 3).map(s => <span key={s.label} className="px-2.5 py-1 bg-brand-lighter text-brand-muted text-xs rounded-full">
                        {s.label}: {s.value}
                      </span>)}
                  </div>
                  <span className="inline-flex items-center mt-5 text-sm font-medium text-brand-accent group-hover:text-brand-accent-hover transition-colors">
                    Ver Detalles
                    <svg className="ml-1 w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20 bg-brand-dark text-center">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-white">¿Necesita una Solución de Vidrio Personalizada?</h2>
          <p className="mt-3 text-white/60">Fabricamos según sus especificaciones: espesor, recubrimiento, color y configuración.</p>
          <a href="/#quote" className="inline-flex items-center justify-center mt-6 px-7 py-3.5 bg-brand-accent hover:bg-brand-accent-hover text-brand-dark font-semibold rounded-md transition-colors">
            Solicitar Cotización
          </a>
        </div>
      </section>
    </main>;
}