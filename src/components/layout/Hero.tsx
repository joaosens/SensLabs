import { ArrowDownRight, Layers, ShieldCheck, Terminal } from 'lucide-react';
import StarBorder from '../ui/StarBorder';
import TechText from '../ui/TechText';

const Hero = () => {
  const brandName = import.meta.env.VITE_BRAND_NAME || 'SENS LABS';
  const heroTag = import.meta.env.VITE_HERO_TAG || 'Software House';
  const heroSubtitle =
    import.meta.env.VITE_HERO_SUBTITLE ||
    'Engenharia de software B2B orientada a precisão operacional. Projetamos e operamos micro-SaaS enxutos para recuperação de ativos, auditoria de glosas, precificação ágil e conformidade documental.';
  const heroCtaText = import.meta.env.VITE_HERO_CTA_TEXT || 'Explorar Catálogo';

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-steel/20 py-12 sm:py-20 lg:py-28"
      aria-labelledby="hero-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-center justify-center gap-3 sm:mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-steel/35 bg-graphite/75 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-silver">
            <Terminal className="h-3.5 w-3.5 text-titanium" />
            {heroTag}
          </span>
        </div>

        <div className="relative mx-auto max-w-4xl">
          <h1 id="hero-heading" className="sr-only">
            Sens Labs
          </h1>
          <div className="h-[96px] w-full sm:h-[160px] md:h-[200px] lg:h-[210px]">
            <TechText
              text={brandName}
              color="#fafafa"
              accentColor="#a1a1aa"
              fontFamily='"IBM Plex Sans", system-ui, sans-serif'
              fontWeight={700}
              fontSize={164}
              letterSpacing={-0.04}
              intro="metrics"
              introDuration={1.6}
              selection={true}
              labels={true}
              draggable={true}
              sweep={true}
            />
          </div>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-relaxed text-silver/85 sm:mt-8 sm:text-lg">
          {heroSubtitle}
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <StarBorder
            as="a"
            href="#portfolio"
            theme="dark"
            hover="lap"
            radius={10}
            className="w-full max-w-xs font-mono text-xs uppercase tracking-widest sm:w-auto sm:text-sm"
          >
            <span>{heroCtaText}</span>
            <ArrowDownRight className="h-4 w-4 text-titanium" />
          </StarBorder>
        </div>

        <div className="mx-auto mt-12 grid max-w-4xl grid-cols-1 gap-px overflow-hidden rounded-xl border border-steel/25 bg-steel/20 sm:mt-14 sm:grid-cols-3">
          <div className="bg-obsidian/90 px-4 py-4 backdrop-blur-sm sm:px-5 sm:py-5 md:px-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-titanium">
              <Layers className="h-3.5 w-3.5" />
              <span>Arquitetura</span>
            </div>
            <p className="mt-2 font-mono text-base font-bold text-ice md:text-lg">Micro-SaaS Modulares</p>
          </div>
          <div className="bg-obsidian/90 px-4 py-4 backdrop-blur-sm sm:px-5 sm:py-5 md:px-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-titanium">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Foco Operacional</span>
            </div>
            <p className="mt-2 font-mono text-base font-bold text-ice md:text-lg">Automação &amp; Compliance</p>
          </div>
          <div className="bg-obsidian/90 px-4 py-4 backdrop-blur-sm sm:px-5 sm:py-5 md:px-6">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-titanium">
              <Terminal className="h-3.5 w-3.5" />
              <span>Ecossistema</span>
            </div>
            <p className="mt-2 font-mono text-base font-bold text-ice md:text-lg">4 Produtos B2B</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
