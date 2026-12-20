"use client";

/* eslint-disable @next/next/no-img-element */
import { useRef } from "react";

export default function FullImageViewer({ src, title }: { src: string; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const previousOverflow = useRef("");
  const open = () => {
    if (!dialog.current || dialog.current.open) return;
    previousOverflow.current = document.body.style.overflow;
    dialog.current.showModal();
    document.body.style.overflow = "hidden";
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" className="artwork-full-trigger" onClick={open}>View Full Image <span aria-hidden="true">↗</span></button>
      <dialog ref={dialog} className="artwork-full-viewer" aria-label={`Full image: ${title}`} onClose={() => { document.body.style.overflow = previousOverflow.current; }}>
        <header className="artwork-full-toolbar"><button type="button" className="artwork-viewer-back" autoFocus onClick={close}><span aria-hidden="true">←</span> Back To Artwork</button><span>{title}</span><button type="button" className="artwork-viewer-close" onClick={close} aria-label="Close full image"><span aria-hidden="true">✕</span> Close</button></header>
        <div className="artwork-full-canvas"><img src={src} alt={title} /></div>
        <p className="artwork-full-hint"><kbd>Esc</kbd><span>Press Escape to return to your artwork</span></p>
      </dialog>
    </>
  );
}
