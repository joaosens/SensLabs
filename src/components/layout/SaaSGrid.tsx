import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Cpu, GitBranch, Shield } from 'lucide-react';
import { products, type Product } from '../../data/products';
import ReflectiveCard from '../ui/ReflectiveCard';
import { playCardHover } from '../ui/sfx';

const ProductCardSlot = ({ product, protocol }: { product: Product; protocol: string }) => {
  const slotRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = slotRef.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      entries => {
        setInView(entries.some(entry => entry.isIntersecting));
      },
      { rootMargin: '120px 0px' }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const isLive = product.status === 'Em Produção';
  const productUrl = `${protocol}://${product.domain}`;

  return (
    <div ref={slotRef} className="group flex flex-col gap-3">
      {inView ? (
        <ReflectiveCard
          name={product.name}
          role={product.description}
          badge={product.badge}
          status={product.status}
          statusColor={product.statusColor}
          idLabel="SUBDOMÍNIO"
          idValue={product.domain}
          href={productUrl}
          ariaLabel={`Acessar ${product.name} (${product.domain})`}
          bannerSrc={product.banner}
          bannerAlt={`Banner minimalista ${product.name}`}
          webcam={false}
          theme="dark"
          tint="#e4e4e7"
          height={390}
          radius={16}
          tiltStrength={8}
        />
      ) : (
        <a
          href={productUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-sfx="reflective-card"
          onPointerEnter={playCardHover}
          className="relative flex min-h-[360px] h-full flex-col justify-between rounded-2xl border border-steel/25 bg-graphite/90 p-4 shadow-2xl transition-colors hover:border-titanium/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-titanium sm:min-h-[390px] sm:p-5"
          aria-label={`Acessar ${product.name} (${product.domain})`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
            <span className="uppercase tracking-wider text-ice">{product.badge}</span>
            <span className="inline-flex items-center gap-2 text-silver/70">
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: product.statusColor }}
                aria-hidden="true"
              />
              {product.status}
            </span>
          </div>
          <div className="my-3 overflow-hidden rounded-[10px]">
            <img
              src={product.banner}
              alt={`Banner minimalista ${product.name}`}
              className="mx-auto block h-auto max-h-[112px] w-full aspect-[400/104] object-contain"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <h3 className="font-mono text-lg font-bold text-ice sm:text-xl">{product.name}</h3>
            <p className="mt-2 text-xs leading-relaxed text-silver/70 sm:text-sm">{product.description}</p>
            <div className="mt-5 flex items-center justify-between gap-3 border-t border-steel/20 pt-3.5 font-mono text-xs text-titanium">
              <span className="truncate">{product.domain}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-silver" />
            </div>
          </div>
        </a>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-xs text-titanium">
        <span className="uppercase tracking-wider">{product.id}</span>
        <a
          href={productUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-sfx="reflective-card"
          onPointerEnter={playCardHover}
          className="inline-flex items-center gap-1.5 text-ice transition-colors hover:text-silver"
        >
          <span>{isLive ? 'Acessar plataforma' : 'Acessar domínio'}</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
};

const SaaSGrid = () => {
  const protocol = import.meta.env.VITE_PROTOCOL || 'https';

  return (
    <>
      <section id="portfolio" className="py-16 sm:py-24" aria-labelledby="portfolio-heading">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col gap-4 border-b border-steel/20 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-titanium">
                01 // PORTFÓLIO DE PRODUTOS
              </p>
              <h2 id="portfolio-heading" className="mt-2 font-mono text-2xl font-bold tracking-tight text-ice sm:text-3xl">
                Ecossistema de Micro-SaaS B2B
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-silver/75">
              Soluções focadas em gargalos críticos de operação empresarial, desenhadas com baixa latência e alta
              confiabilidade.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {products.map(product => (
              <ProductCardSlot key={product.id} product={product} protocol={protocol} />
            ))}
          </div>
        </div>
      </section>

      <section
        id="engenharia"
        className="border-t border-steel/20 bg-obsidian/45 py-16 backdrop-blur-sm sm:py-20"
        aria-labelledby="engineering-heading"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-titanium">
              02 // ENGENHARIA SENS LABS
            </p>
            <h2 id="engineering-heading" className="mt-2 font-mono text-2xl font-bold tracking-tight text-ice sm:text-3xl">
              Princípios de Construção
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <article className="rounded-xl border border-steel/25 bg-obsidian/85 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-steel/30 bg-graphite text-silver">
                <Cpu className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-mono text-base font-bold text-ice">Arquitetura Enxuta</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver/75">
                Interfaces estáticas e microsserviços objetivos, eliminando complexidade acidental e sobrecarga de
                infraestrutura.
              </p>
            </article>

            <article className="rounded-xl border border-steel/25 bg-obsidian/85 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-steel/30 bg-graphite text-silver">
                <Shield className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-mono text-base font-bold text-ice">Confiabilidade B2B</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver/75">
                Fluxos auditáveis para cobrança, auditoria de glosas, precificação CPQ e governança documental.
              </p>
            </article>

            <article className="rounded-xl border border-steel/25 bg-obsidian/85 p-6 sm:col-span-2 lg:col-span-1">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-steel/30 bg-graphite text-silver">
                <GitBranch className="h-5 w-5" />
              </div>
              <h3 className="mt-4 font-mono text-base font-bold text-ice">Evolução Contínua</h3>
              <p className="mt-2 text-sm leading-relaxed text-silver/75">
                Ciclos curtos de entrega entre produtos em produção e roadmap validado diretamente com operações reais.
              </p>
            </article>
          </div>
        </div>
      </section>
    </>
  );
};

export default SaaSGrid;
