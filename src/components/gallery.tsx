'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { Maximize2, X } from 'lucide-react';
import type { Product } from '@/lib/catalog';
import { copy, type Locale } from '@/lib/i18n';

export function Gallery({ locale, images }: { locale: Locale; images: Product['images'] }) {
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const current = images[selected];
  return <div className="product-gallery">
    <button type="button" className="gallery-image" ref={trigger} onClick={() => dialog.current?.showModal()} aria-label={copy.viewGallery[locale]}>
      <Image fill preload={selected === 0} src={current.src} alt={current.alt[locale]} sizes="(max-width: 760px) 100vw, 50vw" />
      <Maximize2 size={19} aria-hidden="true" />
    </button>
    {images.length > 1 && <div className="gallery-thumbs">{images.map((image, index) =>
      <button type="button" aria-pressed={index === selected} aria-label={`${image.alt[locale]} · ${index + 1}/${images.length}`} key={image.src} onClick={() => setSelected(index)}>
        <Image src={image.src} alt={image.alt[locale]} width={72} height={56} />
      </button>)}</div>}
    <dialog className="gallery-dialog" ref={dialog} aria-label={current.alt[locale]} onClose={() => trigger.current?.focus()}
      onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button type="button" className="icon-button" aria-label={copy.close[locale]} onClick={() => dialog.current?.close()}><X aria-hidden="true" /></button>
      <Image src={current.src} alt={current.alt[locale]} width={current.width} height={current.height} />
    </dialog>
  </div>;
}
