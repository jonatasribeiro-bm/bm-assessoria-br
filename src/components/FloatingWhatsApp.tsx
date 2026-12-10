import { FaWhatsapp } from 'react-icons/fa6';
import { whatsappUrl } from '../data/site';

interface FloatingWhatsAppProps {
  hideOnMobile?: boolean;
}

export default function FloatingWhatsApp({ hideOnMobile = false }: FloatingWhatsAppProps) {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a BM Assessoria no WhatsApp"
      className={`fixed bottom-5 right-5 md:bottom-6 md:right-6 z-40 w-[56px] h-[56px] md:w-[60px] md:h-[60px] rounded-full bg-[#25D366] text-white ${
        hideOnMobile ? 'hidden md:flex' : 'flex'
      } items-center justify-center animate-wa-pulse transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white`}
    >
      <FaWhatsapp className="w-7 h-7" aria-hidden="true" />
    </a>
  );
}
