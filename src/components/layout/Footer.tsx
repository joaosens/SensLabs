import { ArrowUpRight, Mail, Phone } from 'lucide-react';
import logoFull from '../../assets/brand/logo-full.svg';
import logoIcon from '../../assets/brand/logo-icon.svg';
import StarBorder from '../ui/StarBorder';

const Footer = () => {
  const instagramUrl = import.meta.env.VITE_INSTAGRAM_URL;
  const instagramHandle = import.meta.env.VITE_INSTAGRAM_HANDLE;
  const contactEmail = import.meta.env.VITE_CONTACT_EMAIL;
  const contactPhone = import.meta.env.VITE_CONTACT_PHONE;
  const contactPhoneUrl = import.meta.env.VITE_CONTACT_PHONE_URL;
  const siteUrl = import.meta.env.VITE_SITE_URL;
  const footerDescription =
    import.meta.env.VITE_FOOTER_DESCRIPTION ||
    'Hub institucional e estúdio de micro-SaaS B2B. Engenharia aplicada para resolver gargalos operacionais com precisão industrial.';
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contato" className="overflow-hidden border-t border-steel/25 bg-obsidian/75 py-14 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src={logoFull}
                alt="Sens Labs Software House"
                className="h-10 w-auto"
                width={175}
                height={48}
                loading="lazy"
                decoding="async"
              />
            </div>
            <p className="max-w-md text-sm leading-relaxed text-silver/70">
              {footerDescription}
            </p>
          </div>

          <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <StarBorder
              as="a"
              href={contactPhoneUrl}
              target="_blank"
              rel="noopener noreferrer"
              theme="dark"
              hover="lap"
              radius={10}
              className="w-full justify-center text-xs font-medium tracking-wider sm:w-auto"
              aria-label={`Telefone ${contactPhone}`}
            >
              <Phone className="h-4 w-4 text-titanium" />
              <span>{contactPhone}</span>
            </StarBorder>

            <StarBorder
              as="a"
              href={`mailto:${contactEmail}`}
              theme="dark"
              hover="lap"
              radius={10}
              className="w-full justify-center text-xs font-medium tracking-wider sm:w-auto"
              aria-label={`E-mail ${contactEmail}`}
            >
              <Mail className="h-4 w-4 text-titanium" />
              <span>{contactEmail}</span>
            </StarBorder>

            <StarBorder
              as="a"
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              theme="dark"
              hover="lap"
              radius={10}
              className="w-full justify-center text-xs font-medium tracking-wider sm:w-auto"
              aria-label={`Instagram ${instagramHandle}`}
            >
              <span>{instagramHandle}</span>
              <ArrowUpRight className="h-4 w-4 text-titanium" />
            </StarBorder>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-steel/20 pt-8 font-mono text-xs text-steel sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <img src={logoIcon} alt="" className="h-5 w-5 opacity-80" width={20} height={20} aria-hidden="true" />
            <span>© {currentYear} Sens Labs Software House.</span>
          </div>
          <a href={siteUrl} className="text-titanium transition-colors hover:text-ice">
            {siteUrl.replace(/^https?:\/\//, '')}
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
