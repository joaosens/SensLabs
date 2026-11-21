import bannerDocCerto from '../assets/banners/banner-doccerto.svg';
import bannerGlosaZero from '../assets/banners/banner-glosazero.svg';
import bannerMicroCpq from '../assets/banners/banner-microcpq.svg';
import bannerRecuperaSimples from '../assets/banners/banner-recuperasimples.svg';

export interface Product {
  id: string;
  name: string;
  status: string;
  statusColor: string;
  description: string;
  domain: string;
  badge: string;
  banner: string;
}

const buildProductMeta = (
  envStatus: string | undefined,
  defaultStatus: string,
  envDomain: string | undefined,
  defaultDomain: string,
  envBadge: string | undefined,
  defaultBadge: string
) => {
  const status = envStatus || defaultStatus;
  return {
    status,
    statusColor: status === 'Em Produção' ? '#22c55e' : '#eab308',
    domain: envDomain || defaultDomain,
    badge: envBadge || defaultBadge
  };
};

export const products: Product[] = [
  {
    id: 'recuperasimples',
    name: 'RecuperaSimples',
    description: 'Recuperação de ativos e automação de cobranças B2B.',
    banner: bannerRecuperaSimples,
    ...buildProductMeta(
      import.meta.env.VITE_SAAS_RECUPERA_STATUS,
      'Em Produção',
      import.meta.env.VITE_SAAS_RECUPERA_DOMAIN,
      'recuperasimples.senslabs.com.br',
      import.meta.env.VITE_SAAS_RECUPERA_BADGE,
      'Ativo'
    )
  },
  {
    id: 'glosazero',
    name: 'GlosaZero',
    description: 'Auditoria automatizada e prevenção de glosas.',
    banner: bannerGlosaZero,
    ...buildProductMeta(
      import.meta.env.VITE_SAAS_GLOSA_STATUS,
      'Roadmap',
      import.meta.env.VITE_SAAS_GLOSA_DOMAIN,
      'glosazero.senslabs.com.br',
      import.meta.env.VITE_SAAS_GLOSA_BADGE,
      'Em Breve'
    )
  },
  {
    id: 'microcpq',
    name: 'Micro-CPQ (OrcaExato)',
    description: 'Configure, Price, Quote ágil para vendas complexas.',
    banner: bannerMicroCpq,
    ...buildProductMeta(
      import.meta.env.VITE_SAAS_CPQ_STATUS,
      'Roadmap',
      import.meta.env.VITE_SAAS_CPQ_DOMAIN,
      'orcaexato.senslabs.com.br',
      import.meta.env.VITE_SAAS_CPQ_BADGE,
      'Em Breve'
    )
  },
  {
    id: 'doccerto',
    name: 'DocCerto',
    description: 'Gestão inteligente e conformidade de documentos.',
    banner: bannerDocCerto,
    ...buildProductMeta(
      import.meta.env.VITE_SAAS_DOC_STATUS,
      'Roadmap',
      import.meta.env.VITE_SAAS_DOC_DOMAIN,
      'doccerto.senslabs.com.br',
      import.meta.env.VITE_SAAS_DOC_BADGE,
      'Em Breve'
    )
  }
];
