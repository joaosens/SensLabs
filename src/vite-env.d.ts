/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL: string;
  readonly VITE_PROTOCOL: string;
  readonly VITE_CONTACT_EMAIL: string;
  readonly VITE_CONTACT_PHONE: string;
  readonly VITE_CONTACT_PHONE_URL: string;
  readonly VITE_INSTAGRAM_URL: string;
  readonly VITE_INSTAGRAM_HANDLE: string;
  readonly VITE_BRAND_NAME: string;
  readonly VITE_HERO_TAG: string;
  readonly VITE_HERO_SUBTITLE: string;
  readonly VITE_HERO_CTA_TEXT: string;
  readonly VITE_FOOTER_DESCRIPTION: string;
  readonly VITE_SAAS_RECUPERA_DOMAIN: string;
  readonly VITE_SAAS_RECUPERA_STATUS: string;
  readonly VITE_SAAS_RECUPERA_BADGE: string;
  readonly VITE_SAAS_GLOSA_DOMAIN: string;
  readonly VITE_SAAS_GLOSA_STATUS: string;
  readonly VITE_SAAS_GLOSA_BADGE: string;
  readonly VITE_SAAS_CPQ_DOMAIN: string;
  readonly VITE_SAAS_CPQ_STATUS: string;
  readonly VITE_SAAS_CPQ_BADGE: string;
  readonly VITE_SAAS_DOC_DOMAIN: string;
  readonly VITE_SAAS_DOC_STATUS: string;
  readonly VITE_SAAS_DOC_BADGE: string;
  readonly VITE_SFX_AMBIENT_VOLUME: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
