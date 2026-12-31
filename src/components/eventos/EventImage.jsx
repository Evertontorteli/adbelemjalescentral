import { useState } from 'react';

/** Imagem do evento no Google Agenda; sem imagem (ou se ela falhar), mostra o `fallback`. */
export function EventImage({ imageUrl, className, fallback = null }) {
  const [imgError, setImgError] = useState(false);
  if (!imageUrl || imgError) return fallback;
  return (
    <div className={`overflow-hidden bg-[#f1f1f4] ${className}`}>
      <img
        src={imageUrl}
        alt=""
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
      />
    </div>
  );
}
