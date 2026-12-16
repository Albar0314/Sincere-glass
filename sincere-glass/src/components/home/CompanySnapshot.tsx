import Link from "next/link";
import FactoryBrollLoop from '@/components/FactoryBrollLoop';
import YouTubeEmbed from "@/components/YouTubeEmbed";
import VideoSchema from "@/components/VideoSchema";

export default function CompanySnapshot() {
  return (
    <FactoryBrollLoop
      overlayOpacity={0.65}
      className="min-h-[500px] md:min-h-[600px] py-20"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-2xl mb-12">
          <p className="text-xs text-[#DAA745] font-semibold uppercase tracking-wider mb-3">
            Inside Sincere Glass
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[#F2F0ED] mb-4">
            A 20,000 m² facility built for jumbo architectural glass
          </h2>
          <p className="text-[#8B95A5] leading-relaxed">
            Fifteen years making architectural glass in Wuhan, now shipping worldwide.
            Our 3.3 m × 15 m tempering and lamination lines are among the largest in Hubei province.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-4 md:gap-8">
          <div>
            <div className="text-3xl md:text-5xl font-bold text-[#DAA745] mb-1">20,000</div>
            <div className="text-xs md:text-sm text-[#F2F0ED]/80">m² facility</div>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-bold text-[#DAA745] mb-1">3.3&times;15</div>
            <div className="text-xs md:text-sm text-[#F2F0ED]/80">m jumbo capability</div>
          </div>
          <div>
            <div className="text-3xl md:text-5xl font-bold text-[#DAA745] mb-1">15+</div>
            <div className="text-xs md:text-sm text-[#F2F0ED]/80">years in production</div>
          </div>
        </div>
                {/* SG-EEAT-ENTITY-V1: Homepage verified entity & disambiguation strip */}
        <div className="mt-8 rounded-xl border border-white/10 bg-[#0F1115]/80 px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="text-xs text-[#C5CCD6] leading-relaxed">
            <span className="font-semibold text-[#DAA745]">Verified Chinese Manufacturer:</span>{" "}
            Wuhan Xincheng Glass Co., Ltd. &amp; Hubei Xinzhicheng Glass Co., Ltd. (Wuhan &amp; Honghu, Hubei, China) &middot; China 3C Certified &middot; MTC &amp; SGS / Intertek / TUV Inspection Supported.
          </div>
          <Link
            href="/about#entity-dossier"
            className="shrink-0 text-xs font-semibold text-[#DAA745] hover:underline"
          >
            Factory Audit Dossier &rarr;
          </Link>
        </div>
        {/* SG-FACTORY-VIDEOS-202612 */}
        <div className="mt-10 max-w-2xl">
          <p className="text-xs uppercase tracking-wider text-[#DAA745] font-semibold mb-2">Factory entrance footage</p>
          <div className="rounded-xl overflow-hidden border border-white/10">
            <YouTubeEmbed videoId="HIUzIrgjsyk" title="Sincere Glass Wuhan factory entrance" aspectRatio="16/9" />
            <VideoSchema videoId="HIUzIrgjsyk" name="Sincere Glass Wuhan factory entrance" description="Exterior entrance of the Sincere Glass (Wuhan Xincheng Glass Co., Ltd.) architectural glass manufacturing facility in Wuhan, Hubei, China." uploadDate="2026-12-01" duration="PT8S" />
          </div>
          <p className="mt-2 text-xs text-[#F2F0ED]/70">Exterior gate of our Wuhan architectural glass manufacturing facility in Hannan District, Hubei.</p>
        </div>
      </div>
    </FactoryBrollLoop>
  );
}