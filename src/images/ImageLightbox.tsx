import { createElement, type ReactNode, useEffect, useRef } from 'react';

type ImageLightboxProps = {
  open: boolean;
  label: string;
  closeLabel: string;
  image: ReactNode;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
  onClose: () => void;
};

export function ImageLightbox({
  open,
  label,
  closeLabel,
  image,
  triggerRef,
  onClose,
}: ImageLightboxProps): ReactNode {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) triggerRef.current?.focus();
      wasOpenRef.current = false;
      return undefined;
    }
    wasOpenRef.current = true;
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    dialog.showModal();
    closeRef.current?.focus();
    return () => {
      if (dialog.open) dialog.close();
    };
  }, [open, triggerRef]);

  if (!open) return null;
  return createElement(
    'dialog',
    {
      ref: dialogRef,
      className: 'applied-case-figure-lightbox',
      'aria-label': label,
      onCancel: (event: Event) => {
        event.preventDefault();
        onClose();
      },
      onClick: (event) => {
        if (event.target === event.currentTarget) onClose();
      },
    },
    createElement(
      'div',
      {
        className: 'applied-case-figure-lightbox-content',
        onClick: (event) => event.stopPropagation(),
      },
      createElement(
        'button',
        {
          type: 'button',
          className: 'applied-case-figure-lightbox-close',
          ref: closeRef,
          'aria-label': closeLabel,
          onClick: onClose,
        },
        '×',
      ),
      image,
    ),
  );
}
