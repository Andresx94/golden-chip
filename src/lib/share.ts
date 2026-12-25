/** La app publicada: es lo que se comparte, aunque se esté probando en la PC. */
export const APP_URL = "https://andresx94.github.io/golden-chip/";

/** Abre el menú de compartir del teléfono. */
export async function shareWithPhone(message: string) {
  try {
    await navigator.share({ title: "Golden Chip", text: message, url: APP_URL });
  } catch {
    // La persona cerró el menú: no hay nada que hacer.
  }
}

/** Copia el mensaje con el enlace. Devuelve si se pudo. */
export async function copyMessage(message: string) {
  try {
    await navigator.clipboard.writeText(`${message} ${APP_URL}`);
    return true;
  } catch {
    return false;
  }
}
