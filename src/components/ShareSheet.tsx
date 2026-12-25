// Menú de compartir propio: el del teléfono ordena las apps a su manera y no se puede cambiar.
// Aquí WhatsApp y Facebook salen siempre primero; "Más" abre el del teléfono.
import { useEffect, useRef, useState } from "react";
import { APP_URL, copyMessage, shareWithPhone } from "../lib/share";

const LOGOS = {
  whatsapp:
    "M17.472 14.382c-.297-.149-1.758-.867-2.030-.967-.273-.099-.471-.148-.670.150-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.150-1.255-.463-2.390-1.475-.883-.788-1.480-1.761-1.653-2.059-.173-.297-.018-.458.130-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.050-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347m-5.421 7.403h-.004a9.870 9.870 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.860 9.860 0 0 1-1.510-5.260c.001-5.450 4.436-9.884 9.888-9.884 2.640 0 5.122 1.030 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.450-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.050 0C5.495 0 .160 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.480-8.413Z",
  facebook:
    "M9.101 23.691v-7.980H6.627v-3.667h2.474v-1.580c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.680 8.680 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.420-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.350 9.101 11.647Z",
};

type Props = { message: string | null; onClose: () => void };

export function ShareSheet({ message, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (message === null) return;
    setCopied(false);
    dialog.current?.showModal();
  }, [message]);

  const close = () => dialog.current?.close();
  const text = message ?? "";

  return (
    <dialog
      ref={dialog}
      className="share"
      aria-label="Compartir"
      onClose={onClose}
      onClick={(e) => e.target === dialog.current && close()}
    >
      <div>
        <p className="quote">{text}</p>
        <div className="apps">
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${text} ${APP_URL}`)}`}
            target="_blank"
            rel="noopener"
            onClick={close}
          >
            <i style={{ background: "#25d366" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={LOGOS.whatsapp} />
              </svg>
            </i>
            WhatsApp
          </a>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(APP_URL)}`}
            target="_blank"
            rel="noopener"
            onClick={close}
          >
            <i style={{ background: "#0866ff" }}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d={LOGOS.facebook} />
              </svg>
            </i>
            Facebook
          </a>
          <button onClick={() => copyMessage(text).then(setCopied)}>
            <i>
              <svg className="line" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d={copied ? "M5 12.500l4.500 4.500L19 7.500" : "M9 9h11v11H9zM15 5V4H4v11h1"}
                />
              </svg>
            </i>
            <span role="status">{copied ? "Copiado" : "Copiar"}</span>
          </button>
          {"share" in navigator && (
            <button
              onClick={() => {
                close();
                shareWithPhone(text);
              }}
            >
              <i>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Z" />
                </svg>
              </i>
              Más
            </button>
          )}
        </div>
      </div>
    </dialog>
  );
}
