import { useId } from 'react';
import { PenTool } from 'lucide-react';
import { FaMeta, FaWhatsapp } from 'react-icons/fa6';
import type { ServiceIconKey } from '../data/site';

interface ServiceIconProps {
  icon: ServiceIconKey;
}

export function GoogleAdsIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width="48"
      height="48"
      className={className}
      aria-label="Google Ads"
    >
      <line
        x1="27"
        y1="72"
        x2="50"
        y2="28"
        stroke="#FBBC04"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <line
        x1="50"
        y1="28"
        x2="73"
        y2="72"
        stroke="#4285F4"
        strokeWidth="22"
        strokeLinecap="round"
      />
      <circle cx="27" cy="72" r="11" fill="#34A853" />
    </svg>
  );
}

export function InstagramGradientIcon({
  className,
  ariaHidden = true,
}: {
  className: string;
  ariaHidden?: boolean;
}) {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={ariaHidden}
    >
      <defs>
        <linearGradient
          id={gradId}
          x1="6"
          y1="42"
          x2="42"
          y2="6"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="35%" stopColor="#DD2A7B" />
          <stop offset="70%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="40" height="40" rx="11" fill={`url(#${gradId})`} />
      <rect
        x="11"
        y="11"
        width="26"
        height="26"
        rx="7.5"
        stroke="#FFFFFF"
        strokeWidth="3"
      />
      <circle cx="24" cy="24" r="6.2" stroke="#FFFFFF" strokeWidth="3" />
      <circle cx="31.5" cy="16.5" r="1.8" fill="#FFFFFF" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M44.1 14.3C43.6 12.5 42.2 11.1 40.4 10.6C37.1 9.7 24 9.7 24 9.7C24 9.7 10.9 9.7 7.6 10.6C5.8 11.1 4.4 12.5 3.9 14.3C3 17.6 3 24 3 24C3 24 3 30.4 3.9 33.7C4.4 35.5 5.8 36.9 7.6 37.4C10.9 38.3 24 38.3 24 38.3C24 38.3 37.1 38.3 40.4 37.4C42.2 36.9 43.6 35.5 44.1 33.7C45 30.4 45 24 45 24C45 24 45 17.6 44.1 14.3Z"
        fill="#FF0033"
      />
      <path d="M19.8 30.1V17.9L30.6 24L19.8 30.1Z" fill="#FFFFFF" />
    </svg>
  );
}

function TikTokBadgeIcon({ className }: { className: string }) {
  return (
    <span
      className={`${className} rounded-[10px] bg-white p-1.5 inline-flex items-center justify-center`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <path
          d="M24.2 6.2C25.4 7.7 27.1 8.7 29.1 8.9V13.1C27.2 13 25.4 12.4 23.9 11.4V20.9C23.9 25.6 20.1 29.4 15.4 29.4C10.7 29.4 6.9 25.6 6.9 20.9C6.9 16.2 10.7 12.4 15.4 12.4C15.9 12.4 16.4 12.5 16.9 12.6V17C16.4 16.8 15.9 16.7 15.4 16.7C13.1 16.7 11.2 18.6 11.2 20.9C11.2 23.2 13.1 25.1 15.4 25.1C17.8 25.1 19.7 23.2 19.7 20.7V4.6H23.9C23.9 5.2 24 5.7 24.2 6.2Z"
          fill="#25F4EE"
          transform="translate(-1.1, -1.1)"
        />
        <path
          d="M24.2 6.2C25.4 7.7 27.1 8.7 29.1 8.9V13.1C27.2 13 25.4 12.4 23.9 11.4V20.9C23.9 25.6 20.1 29.4 15.4 29.4C10.7 29.4 6.9 25.6 6.9 20.9C6.9 16.2 10.7 12.4 15.4 12.4C15.9 12.4 16.4 12.5 16.9 12.6V17C16.4 16.8 15.9 16.7 15.4 16.7C13.1 16.7 11.2 18.6 11.2 20.9C11.2 23.2 13.1 25.1 15.4 25.1C17.8 25.1 19.7 23.2 19.7 20.7V4.6H23.9C23.9 5.2 24 5.7 24.2 6.2Z"
          fill="#FE2C55"
          transform="translate(1.1, 1.1)"
        />
        <path
          d="M24.2 6.2C25.4 7.7 27.1 8.7 29.1 8.9V13.1C27.2 13 25.4 12.4 23.9 11.4V20.9C23.9 25.6 20.1 29.4 15.4 29.4C10.7 29.4 6.9 25.6 6.9 20.9C6.9 16.2 10.7 12.4 15.4 12.4C15.9 12.4 16.4 12.5 16.9 12.6V17C16.4 16.8 15.9 16.7 15.4 16.7C13.1 16.7 11.2 18.6 11.2 20.9C11.2 23.2 13.1 25.1 15.4 25.1C17.8 25.1 19.7 23.2 19.7 20.7V4.6H23.9C23.9 5.2 24 5.7 24.2 6.2Z"
          fill="#000000"
        />
      </svg>
    </span>
  );
}

function GoogleMulticolorGIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="48"
      height="48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Google"
    >
      <path
        d="M43.611 20.083H42V20H24V28H35.303C33.654 32.657 29.223 36 24 36C17.373 36 12 30.627 12 24C12 17.373 17.373 12 24 12C27.059 12 29.842 13.154 31.961 15.039L37.618 9.382C34.046 6.053 29.268 4 24 4C12.955 4 4 12.955 4 24C4 35.045 12.955 44 24 44C35.045 44 44 35.045 44 24C44 22.659 43.862 21.35 43.611 20.083Z"
        fill="#FBBC04"
      />
      <path
        d="M6.306 14.691L12.877 19.51C14.655 15.108 18.961 12 24 12C27.059 12 29.842 13.154 31.961 15.039L37.618 9.382C34.046 6.053 29.268 4 24 4C16.318 4 9.656 8.337 6.306 14.691Z"
        fill="#EA4335"
      />
      <path
        d="M24 44C29.166 44 33.86 42.023 37.409 38.808L31.219 33.57C29.144 35.148 26.675 36 24 36C18.798 36 14.381 32.683 12.717 28.054L6.195 33.079C9.505 39.556 16.227 44 24 44Z"
        fill="#34A853"
      />
      <path
        d="M43.611 20.083H42V20H24V28H35.303C34.514 30.228 33.084 32.148 31.217 33.571L31.219 33.57L37.409 38.808C36.971 39.205 44 34 44 24C44 22.659 43.862 21.35 43.611 20.083Z"
        fill="#4285F4"
      />
    </svg>
  );
}

export function GoogleBusinessProfileIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      width="48"
      height="48"
      className={className}
      aria-label="Perfil da Empresa no Google"
    >
      <path d="M14 40 L22 16 H78 L86 40 Z" fill="#4285F4" />
      <path
        d="M14 40 H86 V42 a10 10 0 0 1 -18 6 a10 10 0 0 1 -18 0 a10 10 0 0 1 -18 0 a10 10 0 0 1 -18 -6 Z"
        fill="#1A73E8"
      />
      <path d="M20 50 V84 H80 V50" fill="#4285F4" />
      <rect x="56" y="62" width="16" height="22" rx="2" fill="#FFFFFF" />
      <rect x="28" y="60" width="20" height="12" rx="2" fill="#FFFFFF" />
    </svg>
  );
}

export function FacebookBlueIcon({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="40"
      height="40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="21" fill="#1877F2" />
      <path
        d="M29.8 25.5L30.6 20.3H25.6V16.9C25.6 15.5 26.3 14.1 28.5 14.1H30.8V9.7C30.8 9.7 28.7 9.3 26.7 9.3C22.5 9.3 19.8 11.8 19.8 16.4V20.3H15.2V25.5H19.8V38.1C20.7 38.2 21.7 38.3 22.7 38.3C23.7 38.3 24.7 38.2 25.6 38.1V25.5H29.8Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function ServiceIcon({ icon }: ServiceIconProps) {
  const iconSize = 'w-[40px] h-[40px] md:w-[48px] md:h-[48px] shrink-0';
  const multiIconSize = 'w-[40px] h-[40px] shrink-0';

  switch (icon) {
    case 'trafego':
      return (
        <div
          className="inline-flex items-center gap-[12px]"
          aria-label="Plataformas: Meta e Google Ads"
        >
          <FaMeta className={`${iconSize} text-[#0866FF]`} aria-hidden="true" />
          <GoogleAdsIcon className={iconSize} />
        </div>
      );
    case 'social':
      return (
        <div
          className="inline-flex items-center gap-[10px]"
          aria-label="Plataformas: Instagram, Facebook e TikTok"
        >
          <InstagramGradientIcon className={multiIconSize} />
          <FacebookBlueIcon className={multiIconSize} />
          <TikTokBadgeIcon className={multiIconSize} />
        </div>
      );
    case 'video':
      return (
        <div
          className="inline-flex items-center gap-[10px]"
          aria-label="Plataformas: YouTube, Instagram e TikTok"
        >
          <YouTubeIcon className={multiIconSize} />
          <InstagramGradientIcon className={multiIconSize} />
          <TikTokBadgeIcon className={multiIconSize} />
        </div>
      );
    case 'google':
      return (
        <div
          className="inline-flex items-center gap-[12px]"
          aria-label="Plataformas: Google e Perfil da Empresa no Google"
        >
          <GoogleMulticolorGIcon className={iconSize} />
          <GoogleBusinessProfileIcon className={iconSize} />
        </div>
      );
    case 'vendas':
      return (
        <div
          className="inline-flex items-center gap-[10px]"
          aria-label="Plataformas: Instagram, TikTok e WhatsApp"
        >
          <InstagramGradientIcon className={multiIconSize} />
          <TikTokBadgeIcon className={multiIconSize} />
          <FaWhatsapp className={`${multiIconSize} text-[#25D366]`} aria-hidden="true" />
        </div>
      );
    case 'identidade':
      return (
        <div
          className="inline-flex items-center gap-[12px]"
          aria-label="Identidade Visual"
        >
          <span className={`${iconSize} rounded-[12px] p-[1.5px] bg-gradient-to-br from-white to-[#9CA3AF] inline-flex items-center justify-center`}>
            <span className="w-full h-full rounded-[10.5px] bg-[#20262C] inline-flex items-center justify-center">
              <PenTool
                className="w-[22px] h-[22px] md:w-[26px] md:h-[26px] text-white"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </span>
          </span>
        </div>
      );
  }
}

export function ServiceBrandBadges(_props: { icon: ServiceIconKey }) {
  return null;
}
