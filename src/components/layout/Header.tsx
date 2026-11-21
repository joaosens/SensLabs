import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logoFull from '../../assets/brand/logo-full.svg';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-steel/25 bg-obsidian/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-3 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-titanium"
          aria-label="Sens Labs — Início"
        >
          <img
            src={logoFull}
            alt="Sens Labs Software House"
            className="h-8 w-auto sm:h-10"
            width={160}
            height={44}
            decoding="async"
          />
        </a>

        <nav className="hidden items-center gap-6 font-mono text-xs uppercase tracking-widest text-titanium sm:flex md:gap-8" aria-label="Navegação principal">
          <a href="#portfolio" className="transition-colors hover:text-ice">
            Portfólio
          </a>
          <a href="#engenharia" className="transition-colors hover:text-ice">
            Engenharia
          </a>
          <a href="#contato" className="transition-colors hover:text-ice">
            Contato
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(open => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-steel/35 bg-graphite/80 text-silver transition-colors hover:border-titanium/60 hover:text-ice focus:outline-none focus-visible:ring-2 focus-visible:ring-titanium sm:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
        >
          {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-steel/20 bg-obsidian/95 px-4 py-3 sm:hidden"
          aria-label="Navegação mobile"
        >
          <div className="flex flex-col gap-1 font-mono text-xs uppercase tracking-widest text-titanium">
            <a
              href="#portfolio"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 transition-colors hover:bg-graphite/80 hover:text-ice"
            >
              Portfólio
            </a>
            <a
              href="#engenharia"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 transition-colors hover:bg-graphite/80 hover:text-ice"
            >
              Engenharia
            </a>
            <a
              href="#contato"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-2.5 transition-colors hover:bg-graphite/80 hover:text-ice"
            >
              Contato
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

export default Header;
