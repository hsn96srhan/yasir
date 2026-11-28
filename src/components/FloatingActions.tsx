import React from 'react';
import { MapPin } from 'lucide-react';
import { BRAND } from '../data/content';
import { trackWhatsAppClick, trackLocationClick } from '../utils/analytics';

export const FloatingActions: React.FC = () => {
  return (
    <div className="fixed bottom-5 left-5 z-50 flex flex-col gap-3">
      {/* 1. Circular Green WhatsApp icon button */}
      <a
        href={BRAND.whatsappUrl('مرحباً مطبعة الأداء اليسير، أرغب في طلب تسعيرة')}
        onClick={() => trackWhatsAppClick('floating_button')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="تواصل واتساب مباشر"
        className="w-12 h-12 rounded-full shadow-lg flex items-center justify-center bg-[#25D366] hover:bg-[#20ba59] text-white hover:scale-105 transition-all duration-200"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          stroke="currentColor"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-6 h-6 fill-white stroke-none"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.455 5.711 1.456h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.411z" />
        </svg>
      </a>

      {/* 2. Circular Navy MapPin Location icon button */}
      <a
        href={BRAND.mapsUrl}
        onClick={() => trackLocationClick('floating_button')}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="موقعنا على خرائط جوجل"
        className="w-12 h-12 rounded-full shadow-lg border border-white/20 flex items-center justify-center bg-[#0A1128] hover:bg-[#162145] text-white hover:scale-105 transition-all duration-200"
      >
        <MapPin className="w-5 h-5 text-red-400" />
      </a>
    </div>
  );
};

