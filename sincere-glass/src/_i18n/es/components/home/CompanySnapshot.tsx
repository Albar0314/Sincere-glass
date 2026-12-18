import Link from "next/link";
import FactoryBrollLoop from "@/_i18n/es/components/FactoryBrollLoop";
import YouTubeEmbed from "@/_i18n/es/components/YouTubeEmbed";
import VideoSchema from "@/_i18n/es/components/VideoSchema";
export default function CompanySnapshot() {
  return <FactoryBrollLoop overlayOpacity={0.65} className="min-h-[500px] md:min-h-[600px] py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs text-[#DAA745] font-semibold uppercase tracking-wider mb-3">
            Dentro de Sincere Glass
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-4">
            Unas instalaciones de 20.000 m² diseñadas para vidrio arquitectónico de gran formato
          </h2>
          <p className="text-[#8B95A5] leading-relaxed">
            Quince años fabricando vidrio arquitectónico en Wuhan, con envíos a todo el mundo.
            Nuestras líneas de templado y laminado de 3,3 m × 15 m se encuentran entre las de mayor capacidad en la provincia de Hubei.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 md:gap-8">
          <div>
            <div className="text-3xl md:text-5xl font-bold text-[#DAA745] mb-1">20,000</div>
            <div className="text-xs md:text-sm text-[#F2F0ED]/80">m² de instalaciones</div>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-bold text-[#DAA745] mb-1">3.3&times;15</div>
            <div className="text-xs md:text-sm text-[#F2F0ED]/80">m de capacidad para grandes formatos</div>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-bold text-[#DAA745] mb-1">15+</div>
            <div className="text-xs md:text-sm text-[#F2F0ED]/80">años en producción</div>
          </div>
        </div>
                {/* SG-EEAT-ENTITY-V1: Homepage verified entity & disambiguation strip */}
        <div className="mt-8 rounded-xl border border-white/10 bg-[#0F1115]/80 px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="text-xs text-[#C5CCD6] leading-relaxed">
            <span className="font-semibold text-[#DAA745]">Fabricante chino verificado:</span>{" "}
            Wuhan Xincheng Glass Co., Ltd. y Hubei Xinzhicheng Glass Co., Ltd. (Wuhan y Honghu, Hubei, China) · Certificación 3C de China · Compatible con MTC e inspección SGS / Intertek / TUV.
          </div>
          <Link href="/about#entity-dossier" className="shrink-0 text-xs font-semibold text-[#DAA745] hover:underline">
            Dossier de auditoría de fábrica →
          </Link>
        </div>
        {/* SG-FACTORY-VIDEOS-202612 */}
        <div className="mt-10 max-w-2xl">
          <p className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-2">Imágenes de la entrada de la fábrica</p>
          <div className="rounded-xl overflow-hidden border border-white/10">
            <YouTubeEmbed videoId="HIUzIrgjsyk" title="Entrada de la fábrica de Sincere Glass en Wuhan" aspectRatio="16/9" />
            <VideoSchema videoId="HIUzIrgjsyk" name="Sincere Glass Wuhan factory entrance" description="Entrada exterior de las instalaciones de fabricación de vidrio arquitectónico de Sincere Glass (Wuhan Xincheng Glass Co., Ltd.) en Wuhan, Hubei, China." uploadDate="2026-12-01" duration="PT8S" />
          </div>
          <p className="mt-2 text-xs text-[#F2F0ED]/70">Puerta exterior de nuestra instalación de fabricación de vidrio arquitectónico en Wuhan, Distrito de Hannan, Hubei.</p>
        </div>
      </div>
    </FactoryBrollLoop>;
}