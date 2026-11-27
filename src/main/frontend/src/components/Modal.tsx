import { type ReactNode, useEffect } from "react";

interface ModalProps {
  titulo: string;
  onFechar: () => void;
  children: ReactNode;
}

function Modal({ titulo, onFechar, children }: ModalProps) {
  // FECHAR COM A TECLA ESC E TRAVAR A ROLAGEM DA PÁGINA POR TRÁS
  useEffect(() => {
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === "Escape") onFechar();
    }

    const overflowAnterior = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", aoTeclar);

    return () => {
      document.body.style.overflow = overflowAnterior;
      document.removeEventListener("keydown", aoTeclar);
    };
  }, [onFechar]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(evento) => {
        // SÓ FECHA SE O CLIQUE FOR NO FUNDO ESCURO
        if (evento.target === evento.currentTarget) onFechar();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={titulo}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col rounded-lg bg-gray-100 shadow-xl"
      >
        <div className="flex items-center justify-between rounded-t-lg border-b border-gray-200 bg-white px-4 py-3">
          <h2 className="text-lg font-bold text-gray-800">{titulo}</h2>

          <button
            type="button"
            onClick={onFechar}
            aria-label="Fechar"
            className="rounded-md px-2 text-2xl leading-none text-gray-500 hover:text-gray-800"
          >
            ×
          </button>
        </div>

        <div className="overflow-y-auto p-4">{children}</div>
      </div>
    </div>
  );
}

export default Modal;