/** En el móvil abre el menú nativo ("Guardar imagen"); en ordenador, descarga el archivo. */
export async function saveImage(
  file: File | null,
  url: string,
  fileName: string
): Promise<void> {
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches;

  if (file && isTouchDevice && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      throw error;
    }
    return;
  }

  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
