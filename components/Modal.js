'use client';

import { useLayoutEffect, useRef } from 'react';

export default function Modal({ label, onClose, children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="m-auto w-full max-w-none h-full max-h-none bg-transparent p-3 sm:p-4 open:flex items-center justify-center text-white"
    >
      {children}
    </dialog>
  );
}
