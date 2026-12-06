import { createElement, type ReactNode, useRef, useState } from 'react';
import type { Locale } from '../locales.ts';
import {
  httpsImageSource,
  type ImageAsset,
  type ImageLayout,
  imageCatalog,
  imageForSlot,
  imagePlacement,
} from './catalog.ts';
import { ImageLightbox } from './ImageLightbox.tsx';

type ImageSlotProps = {
  id: string;
  locale?: Locale;
  expandLabel?: string;
  zoomLabel?: string;
  closeLabel?: string;
  source?: string;
  fallback?: ReactNode;
};

function RemoteImage({
  source,
  layout,
  fallback,
}: {
  source?: string;
  layout: ImageLayout;
  fallback?: ReactNode;
}) {
  const [failed, setFailed] = useState<string>();
  const src = httpsImageSource(source);
  if (!src || src === failed) return fallback ?? null;
  return createElement('img', {
    src,
    alt: '',
    className: layout.className,
    referrerPolicy: layout.referrerPolicy,
    onError: () => setFailed(src),
  });
}

function imageElement(asset: ImageAsset, layout: ImageLayout) {
  return createElement('img', {
    src: asset.src,
    alt: asset.alt,
    width: layout.width ?? asset.width,
    height: layout.height ?? asset.height,
    className: layout.element === 'image' ? layout.className : undefined,
    decoding: layout.decoding,
    'aria-hidden': layout.hidden,
  });
}

export function ImageSlot({
  id,
  locale = 'en',
  expandLabel,
  zoomLabel,
  closeLabel = 'Close',
  source,
  fallback,
}: ImageSlotProps): ReactNode {
  const [isZoomed, setIsZoomed] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const placement = imagePlacement(id);
  if (!placement) return fallback ?? null;
  const layout = imageCatalog.layouts[placement.layout];
  if (!layout) throw new Error(`Unknown image layout: ${placement.layout}`);
  if (placement.remote) return createElement(RemoteImage, { source, layout, fallback });

  const asset = imageForSlot(id, locale);
  if (!asset) throw new Error(`Missing image asset: ${id}`);
  if (layout.element === 'metadata') throw new Error(`Image belongs in document metadata: ${id}`);
  if (layout.element === 'mask')
    return createElement('span', {
      className: layout.className,
      style: { maskImage: `url("${asset.src}")` },
    });

  const image = imageElement(asset, layout);
  if (layout.element === 'image') return image;

  const link = { href: asset.src, target: '_blank', rel: 'noreferrer' };
  if (layout.expand === 'caption' && !expandLabel) throw new Error(`Missing image link label: ${id}`);
  return createElement(
    'figure',
    { className: layout.className, lang: asset.language, 'data-figure': placement.identifier },
    layout.expand === 'image'
      ? createElement('a', link, image)
      : zoomLabel
        ? createElement(
            'button',
            {
              type: 'button',
              className: 'applied-case-figure-zoom-trigger',
              ref: triggerRef,
              'aria-label': zoomLabel,
              onClick: () => setIsZoomed(true),
            },
            image,
          )
        : image,
    layout.expand === 'caption'
      ? createElement('figcaption', { lang: locale }, createElement('a', link, expandLabel))
      : null,
    zoomLabel
      ? createElement(ImageLightbox, {
          open: isZoomed,
          label: zoomLabel,
          closeLabel,
          image: imageElement(asset, layout),
          triggerRef,
          onClose: () => setIsZoomed(false),
        })
      : null,
  );
}
