import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';

type PageZoomProps = {
  page: { src: string; title: string } | null;
  onClose: () => void;
};

/** Página del eBook a tamaño legible. El botón "atrás" del celular la cierra en vez de salir de la web. */
export default function PageZoom({ page, onClose }: PageZoomProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!page || !dialog) return;

    const handleBack = () => closeRef.current();
    if (!history.state?.pageZoom) history.pushState({ pageZoom: true }, '');
    window.addEventListener('popstate', handleBack);
    if (!dialog.open) dialog.showModal();
    // Salta el margen blanco de la página y empieza en el texto.
    scrollRef.current?.scrollTo(70, 80);
    document.documentElement.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('popstate', handleBack);
      document.documentElement.style.overflow = '';
      dialog.close();
    };
  }, [page]);

  // Cerrar pasa siempre por el historial, para no dejar una entrada de más.
  const requestClose = () => history.back();

  return (
    <dialog
      ref={dialogRef}
      aria-label={page ? `Página ampliada: ${page.title}` : undefined}
      onCancel={(e) => {
        e.preventDefault();
        requestClose();
      }}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden bg-surface p-0 text-ink"
    >
      {page && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between gap-3 border-b border-line py-2 pl-5 pr-2">
            <p className="font-serif text-lg font-semibold leading-tight">{page.title}</p>
            <button
              type="button"
              onClick={requestClose}
              className="flex h-11 flex-shrink-0 items-center gap-1.5 rounded-xl px-3 text-base font-semibold text-forest-dark"
            >
              <X size={20} aria-hidden="true" /> Cerrar
            </button>
          </div>
          <div ref={scrollRef} className="flex-1 overflow-auto overscroll-contain" tabIndex={0}>
            <img
              src={page.src}
              alt={`Página del eBook: ${page.title}`}
              width={1400}
              height={1980}
              className="mx-auto h-auto w-[720px] max-w-none md:w-[900px]"
            />
          </div>
        </div>
      )}
    </dialog>
  );
}
