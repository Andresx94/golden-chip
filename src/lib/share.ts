/** La app publicada: es lo que se comparte, aunque se esté probando en la PC. */
const APP_URL = "https://andresx94.github.io/golden-chip/";

/** Abre el menú de compartir del teléfono; si no existe, abre WhatsApp. */
export async function share(message: string) {
  if (navigator.share) {
    try {
      await navigator.share({ title: "Golden Chip", text: message, url: APP_URL });
    } catch {
      // La persona cerró el menú: no hay nada que hacer.
    }
    return;
  }
  const text = encodeURIComponent(`${message} ${APP_URL}`);
  window.open(`https://wa.me/?text=${text}`, "_blank", "noopener");
}
