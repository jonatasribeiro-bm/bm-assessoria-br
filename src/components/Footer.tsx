import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Layers, MapPin, Play } from 'lucide-react';
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp, FaYoutube } from 'react-icons/fa6';
import {
  bmLogoWhiteSrc,
  contact,
  instagramHandle,
  instagramProfileUrl,
  whatsappUrl,
} from '../data/site';
import { useInstagramFeed } from '../hooks/useInstagramFeed';

interface FooterProps {
  minimal?: boolean;
}

const socialItems = [
  {
    label: 'Instagram da BM Assessoria',
    href: instagramProfileUrl,
    icon: FaInstagram,
  },
  {
    label: 'Facebook da BM Assessoria',
    href: contact.facebook,
    icon: FaFacebookF,
  },
  {
    label: 'YouTube da BM Assessoria',
    href: contact.youtube,
    icon: FaYoutube,
  },
  {
    label: 'TikTok da BM Assessoria',
    href: contact.tiktok,
    icon: FaTiktok,
  },
  {
    label: 'WhatsApp da BM Assessoria',
    href: whatsappUrl,
    icon: FaWhatsapp,
  },
];

export default function Footer({ minimal = false }: FooterProps) {
  const [visibleCount, setVisibleCount] = useState(8);
  const { posts, profile, isLoading } = useInstagramFeed();

  const totalPosts = posts.length;
  const isFourColLayout = totalPosts >= 8;
  const maxVisiblePosts =
    totalPosts >= 12
      ? 12
      : totalPosts >= 8
        ? 8
        : totalPosts >= 6
          ? 6
          : totalPosts;
  const displayLimit =
    totalPosts >= 12 ? Math.min(visibleCount, maxVisiblePosts) : maxVisiblePosts;
  const visiblePosts = posts.slice(0, displayLimit);
  const canLoadMore = !isLoading && totalPosts >= 12 && visiblePosts.length < maxVisiblePosts;
  const formattedFollowers =
    profile && typeof profile.followers === 'number'
      ? `${new Intl.NumberFormat('pt-BR').format(profile.followers)} seguidores`
      : null;

  const displayHandle = instagramHandle.startsWith('@')
    ? instagramHandle
    : `@${instagramHandle}`;

  const bottomBar = (
    <div className="bg-black border-t border-white/10 py-[24px]">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/70">
        <p className="text-center sm:text-left">
          ©2026 Todos os direitos reservados a{' '}
          <strong className="font-bold text-white">BM Assessoria</strong>
        </p>
        <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4">
          <Link
            to="/privacidade"
            className="text-white/80 hover:text-white underline underline-offset-4 transition-colors py-1"
          >
            Política de Privacidade
          </Link>
        </div>
      </div>
    </div>
  );

  if (minimal) {
    return (
      <footer className="bg-[#0B0E11] border-t border-white/8">
        {bottomBar}
      </footer>
    );
  }

  return (
    <footer className="bg-[#0B0E11] border-t border-white/8 pt-16">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-10">
          {/* Column 1 (left): Logo, tagline, 5 social circles */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-lg"
            >
              <img
                src={bmLogoWhiteSrc}
                alt="BM Assessoria"
                width={129}
                height={36}
                loading="lazy"
                className="h-[36px] w-auto object-contain"
              />
            </Link>

            <p className="text-white/75 text-[15px] leading-relaxed max-w-xs">
              Marketing e Vendas para empresas que querem vender todos os dias.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {socialItems.map(({ label, href, icon: Icon }) => {
                const isPlaceholder = href.startsWith('[');
                return (
                  <a
                    key={label}
                    href={isPlaceholder ? '#contato' : href}
                    target={isPlaceholder ? undefined : '_blank'}
                    rel={isPlaceholder ? undefined : 'noopener noreferrer'}
                    onClick={isPlaceholder ? (e) => e.preventDefault() : undefined}
                    aria-label={label}
                    className="w-[40px] h-[40px] rounded-full border border-white text-white inline-flex items-center justify-center transition-colors hover:bg-white hover:text-[#20262C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2 (center): Contato */}
          <div className="lg:col-span-3 space-y-5">
            <h3 className="text-lg font-display font-bold text-white">Contato</h3>
            <ul className="space-y-4 text-[15px] text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-white shrink-0 mt-1" aria-hidden="true" />
                <span>
                  R. Mal. Rondon, 2083, Sala 104
                  <br />
                  Centro, Campo Grande - MS
                </span>
              </li>
              <li>
                <a
                  href={`https://wa.me/${contact.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 hover:text-white transition-colors"
                >
                  <FaWhatsapp className="w-4 h-4 text-white shrink-0 mt-1" aria-hidden="true" />
                  <span>WhatsApp: {contact.phoneLabel}</span>
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-white shrink-0 mt-1" aria-hidden="true" />
                <span>Horário de atendimento: Seg a Sex, das 8h às 18h</span>
              </li>
            </ul>
          </div>

          {/* Column 3 (right): Instagram profile header + square grid */}
          <div className="lg:col-span-5">
            {isLoading ? (
              <div aria-label="Carregando publicações do Instagram" className="space-y-4">
                {/* Header skeleton */}
                <div className="flex items-center gap-3">
                  <div className="w-[40px] h-[40px] rounded-full bg-[#303942] animate-pulse shrink-0" />
                  <div className="space-y-1.5">
                    <div className="h-4 w-28 rounded bg-[#303942] animate-pulse" />
                    <div className="h-3 w-24 rounded bg-[#303942] animate-pulse" />
                  </div>
                </div>
                {/* 4x2 square skeleton grid */}
                <div className="grid grid-cols-3 md:grid-cols-4 gap-[8px]">
                  {Array.from({ length: 8 }).map((_, idx) => (
                    <div
                      key={idx}
                      className="aspect-square rounded-[6px] bg-[#303942] animate-pulse"
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div>
                {/* Instagram profile header row */}
                <a
                  href={instagramProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-3 ${
                    visiblePosts.length > 0 ? 'mb-4' : ''
                  } group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80 rounded-lg`}
                >
                  {profile?.picture ? (
                    <img
                      src={profile.picture}
                      alt={`Foto de perfil ${displayHandle}`}
                      width={40}
                      height={40}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-[40px] h-[40px] rounded-full ring-2 ring-white object-cover shrink-0"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="w-[40px] h-[40px] rounded-full ring-2 ring-white bg-[#303942] inline-flex items-center justify-center shrink-0"
                    >
                      <FaInstagram className="w-5 h-5 text-white" />
                    </span>
                  )}

                  <div className="leading-tight">
                    <div className="text-[15px] font-semibold text-white group-hover:underline underline-offset-2">
                      {displayHandle}
                    </div>
                    {formattedFollowers && (
                      <div className="text-[13px] text-[#9CA3AF] mt-0.5">
                        {formattedFollowers}
                      </div>
                    )}
                  </div>
                </a>

                {/* Adaptive square grid: 3 cols mobile; 4 cols if >=8 posts or 3 cols if <8 */}
                {visiblePosts.length > 0 && (
                  <div
                    className={`grid grid-cols-3 ${
                      isFourColLayout ? 'md:grid-cols-4' : 'md:grid-cols-3'
                    } gap-[8px]`}
                  >
                    {visiblePosts.map((post, index) => (
                      <a
                        key={`${post.url}-${index}`}
                        href={post.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={post.alt}
                        className="group relative aspect-square rounded-[6px] overflow-hidden bg-[#303942] block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                      >
                        <img
                          src={post.image}
                          alt={post.alt}
                          width={400}
                          height={400}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />

                        {/* Post type indicator */}
                        {post.type === 'carousel' && (
                          <span
                            aria-hidden="true"
                            className="absolute top-2 right-2 z-10 text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]"
                          >
                            <Layers className="w-[16px] h-[16px]" strokeWidth={2.2} />
                          </span>
                        )}

                        {post.type === 'video' && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none"
                          >
                            <Play
                              className="w-[28px] h-[28px] text-white fill-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.7)]"
                              strokeWidth={1.75}
                            />
                          </span>
                        )}

                        {/* 40% dark overlay on hover */}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                        />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Action buttons below */}
            <div className="flex flex-wrap items-center gap-3 mt-4">
              {canLoadMore && (
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount((prev) => Math.min(prev + 4, maxVisiblePosts))
                  }
                  className="min-h-[44px] px-4 py-2 rounded-[8px] bg-[#20262C] hover:bg-[#2B333B] border border-white/15 text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
                >
                  Carregar mais...
                </button>
              )}

              <a
                href={instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2 rounded-[8px] bg-[#3B82F6] hover:bg-[#2563EB] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
              >
                <FaInstagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Seguir no Instagram</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom copyright bar */}
      {bottomBar}
    </footer>
  );
}
