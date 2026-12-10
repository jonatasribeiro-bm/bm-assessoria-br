import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Headset, Menu, Sparkles, Store, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  bmLogoWhiteSrc,
  navLinks,
  products,
  services,
  type ProductItem,
} from '../data/site';

interface NavbarProps {
  minimal?: boolean;
  adCtaHref?: string;
}

function renderProductNavIcon(
  icon: ProductItem['cardIcon'],
  accent: string,
  sizeClass = 'w-5 h-5'
) {
  switch (icon) {
    case 'headset':
      return (
        <Headset
          className={`${sizeClass} shrink-0`}
          style={{ color: accent }}
          strokeWidth={1.9}
          aria-hidden="true"
        />
      );
    case 'sparkles':
      return (
        <Sparkles
          className={`${sizeClass} shrink-0`}
          style={{ color: accent }}
          strokeWidth={1.9}
          aria-hidden="true"
        />
      );
    case 'store':
      return (
        <Store
          className={`${sizeClass} shrink-0`}
          style={{ color: accent }}
          strokeWidth={1.9}
          aria-hidden="true"
        />
      );
  }
}

export default function Navbar({ minimal = false, adCtaHref }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'products' | null>(null);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const productsDropdownRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  function handleLogoClick() {
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setMobileOpen(false);
    setOpenDropdown(null);
  }

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      const inServices =
        servicesDropdownRef.current && servicesDropdownRef.current.contains(target);
      const inProducts =
        productsDropdownRef.current && productsDropdownRef.current.contains(target);
      if (!inServices && !inProducts) {
        setOpenDropdown(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  if (minimal) {
    return (
      <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/8">
        <div
          className={`max-w-[1200px] mx-auto px-4 md:px-8 h-[68px] md:h-[76px] flex items-center ${
            adCtaHref ? 'justify-between gap-4' : 'justify-center md:justify-start'
          }`}
        >
          <img
            src={bmLogoWhiteSrc}
            alt="BM Assessoria"
            width={143}
            height={40}
            className="h-[32px] md:h-[40px] w-auto object-contain select-none"
          />

          {adCtaHref && (
            <a
              href={adCtaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-sm px-5 min-h-[44px] rounded-[12px] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <FaWhatsapp className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Quero saber mais</span>
            </a>
          )}
        </div>
      </header>
    );
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/8">
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 h-[68px] md:h-[76px] flex items-center justify-between gap-6">
          {/* Left: BM Logo */}
          <Link
            to="/"
            onClick={handleLogoClick}
            className="relative z-20 inline-flex items-center py-[8px] min-h-[48px] min-w-[140px] shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-lg"
            aria-label="BM Assessoria - página inicial"
          >
            <img
              src={bmLogoWhiteSrc}
              alt="BM Assessoria"
              width={143}
              height={40}
              className="h-[32px] md:h-[40px] w-auto object-contain"
            />
          </Link>

          {/* Center: Navigation Links (Desktop) */}
          <nav
            aria-label="Navegação principal"
            className="relative z-10 hidden lg:flex items-center gap-7 text-[15px] font-medium text-white/80"
          >
            {navLinks.map((item) => {
              if (item.dropdownType === 'services') {
                const isOpen = openDropdown === 'services';
                const isActive = pathname === '/servicos' || pathname.startsWith('/servicos/');
                return (
                  <div
                    key={item.to}
                    ref={servicesDropdownRef}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown('services')}
                    onMouseLeave={() =>
                      setOpenDropdown((prev) => (prev === 'services' ? null : prev))
                    }
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenDropdown((prev) => (prev === 'services' ? null : 'services'))
                      }
                      className={`inline-flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-md cursor-pointer ${
                        isActive ? 'text-white font-semibold' : ''
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        role="menu"
                        aria-label="Lista de serviços"
                        className="absolute left-0 top-full pt-2 w-[310px]"
                      >
                        <div className="bg-[#111418] border border-white/12 rounded-[14px] p-2 shadow-2xl">
                          {services.map((service) => (
                            <Link
                              key={service.slug}
                              to={`/servicos/${service.slug}`}
                              role="menuitem"
                              className="block px-3.5 py-2.5 rounded-[10px] text-sm text-white/85 hover:text-white hover:bg-[#303942] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                            >
                              <div className="font-semibold text-white">{service.name}</div>
                            </Link>
                          ))}
                          <div className="my-1.5 border-t border-white/10" />
                          <Link
                            to="/servicos"
                            role="menuitem"
                            className="flex items-center justify-between px-3.5 py-2.5 rounded-[10px] text-sm font-semibold text-white hover:bg-[#303942] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                          >
                            <span>Ver todos os serviços</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              if (item.dropdownType === 'products') {
                const isOpen = openDropdown === 'products';
                const isActive = pathname === '/produtos' || pathname.startsWith('/produtos/');
                return (
                  <div
                    key={item.to}
                    ref={productsDropdownRef}
                    className="relative"
                    onMouseEnter={() => setOpenDropdown('products')}
                    onMouseLeave={() =>
                      setOpenDropdown((prev) => (prev === 'products' ? null : prev))
                    }
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-haspopup="true"
                      onClick={() =>
                        setOpenDropdown((prev) => (prev === 'products' ? null : 'products'))
                      }
                      className={`inline-flex items-center gap-1.5 py-2 whitespace-nowrap shrink-0 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-md cursor-pointer ${
                        isActive ? 'text-white font-semibold' : ''
                      }`}
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    {isOpen && (
                      <div
                        role="menu"
                        aria-label="Lista de produtos"
                        className="absolute left-0 top-full pt-2 w-[380px]"
                      >
                        <div className="bg-[#303942] border border-white/12 rounded-[16px] p-[16px] shadow-[0_20px_50px_rgba(0,0,0,0.45)] space-y-1">
                          {products.map((product) => (
                            <Link
                              key={product.slug}
                              to={`/produtos/${product.slug}`}
                              role="menuitem"
                              className="flex items-start gap-3.5 p-3 rounded-[12px] transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                            >
                              <div
                                className="w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 border"
                                style={{
                                  backgroundColor: `${product.accent}1A`,
                                  borderColor: `${product.accent}40`,
                                }}
                              >
                                {renderProductNavIcon(product.cardIcon, product.accent)}
                              </div>
                              <div className="min-w-0 flex-1">
                                {product.logoWhite ? (
                                  <img
                                    src={product.logoWhite}
                                    alt={product.logoAlt ?? product.name}
                                    width={product.logoWidth ?? 1213}
                                    height={product.logoHeight ?? 195}
                                    className={`${
                                      product.slug === 'secretaria-lucrativa'
                                        ? 'max-h-[22px]'
                                        : 'max-h-[36px]'
                                    } max-w-full w-auto object-contain object-left mb-1`}
                                  />
                                ) : (
                                  <div className="font-display font-bold text-sm text-white leading-snug">
                                    {product.name}
                                  </div>
                                )}
                                <div className="text-xs text-white/70 leading-snug mt-0.5">
                                  {product.navTagline}
                                </div>
                              </div>
                            </Link>
                          ))}
                          <div className="my-2 border-t border-white/10" />
                          <Link
                            to="/produtos"
                            role="menuitem"
                            className="flex items-center justify-between px-3 py-2.5 rounded-[10px] text-sm font-semibold text-white hover:bg-white/[0.06] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                          >
                            <span>Ver todos os produtos</span>
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              const isActive = pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={`py-2 whitespace-nowrap shrink-0 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-md ${
                    isActive ? 'text-white font-semibold' : ''
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Primary CTA + Mobile Hamburger */}
          <div className="relative z-10 flex items-center gap-3 shrink-0">
            <Link
              to="/diagnostico"
              className="hidden sm:inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-sm px-5 min-h-[44px] rounded-[12px] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#E6E8EA] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
            >
              <span>Agendar diagnóstico</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>

            <button
              type="button"
              aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-[10px] border border-white/12 text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 top-[68px] z-40 bg-black overflow-y-auto px-4 py-8 lg:hidden"
        >
          <nav className="flex flex-col gap-2 max-w-[600px] mx-auto" aria-label="Menu mobile">
            <div className="py-3 px-3 border-b border-white/10">
              <div className="text-xs uppercase tracking-[0.16em] text-white/60 font-semibold mb-3">
                Serviços
              </div>
              <div className="flex flex-col gap-1">
                {services.map((service) => (
                  <Link
                    key={service.slug}
                    to={`/servicos/${service.slug}`}
                    className="flex items-center min-h-[44px] px-2 text-base font-medium text-white/85 hover:text-white rounded-lg hover:bg-white/5"
                  >
                    {service.name}
                  </Link>
                ))}
                <Link
                  to="/servicos"
                  className="flex items-center justify-between min-h-[44px] px-2 mt-1 text-base font-semibold text-white rounded-lg hover:bg-white/5"
                >
                  <span>Ver todos os serviços</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="py-3 px-3 border-b border-white/10">
              <div className="text-xs uppercase tracking-[0.16em] text-white/60 font-semibold mb-3">
                Produtos
              </div>
              <div className="flex flex-col gap-1.5">
                {products.map((product) => (
                  <Link
                    key={product.slug}
                    to={`/produtos/${product.slug}`}
                    className="flex items-start gap-3 min-h-[48px] px-2.5 py-2 rounded-[10px] hover:bg-white/5 transition-colors"
                  >
                    <div
                      className="w-9 h-9 rounded-[9px] flex items-center justify-center shrink-0 border mt-0.5"
                      style={{
                        backgroundColor: `${product.accent}1A`,
                        borderColor: `${product.accent}40`,
                      }}
                    >
                      {renderProductNavIcon(product.cardIcon, product.accent, 'w-4 h-4')}
                    </div>
                    <div className="min-w-0 flex-1">
                      {product.logoWhite ? (
                        <img
                          src={product.logoWhite}
                          alt={product.logoAlt ?? product.name}
                          width={product.logoWidth ?? 1213}
                          height={product.logoHeight ?? 195}
                          className={`${
                            product.slug === 'secretaria-lucrativa'
                              ? 'max-h-[22px]'
                              : 'max-h-[36px]'
                          } max-w-full w-auto object-contain object-left mb-1`}
                        />
                      ) : (
                        <div className="text-base font-semibold text-white leading-snug">
                          {product.name}
                        </div>
                      )}
                      <div className="text-xs text-white/65 leading-snug mt-0.5">
                        {product.navTagline}
                      </div>
                    </div>
                  </Link>
                ))}
                <Link
                  to="/produtos"
                  className="flex items-center justify-between min-h-[44px] px-2 mt-1 text-base font-semibold text-white rounded-lg hover:bg-white/5"
                >
                  <span>Ver todos os produtos</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <Link
              to="/sobre"
              className="flex items-center min-h-[48px] px-3 text-xl font-display font-bold text-white border-b border-white/10"
            >
              Sobre
            </Link>
            <Link
              to="/contato"
              className="flex items-center min-h-[48px] px-3 text-xl font-display font-bold text-white border-b border-white/10"
            >
              Contato
            </Link>

            <div className="pt-6">
              <Link
                to="/diagnostico"
                className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#20262C] font-bold text-base min-h-[48px] px-6 rounded-[12px]"
              >
                <span>Agendar diagnóstico</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
