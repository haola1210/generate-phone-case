export interface LoadedImageData {
  dataUrl: string;
  image: HTMLImageElement;
}

/**
 * Loads an HTMLImageElement from any URL or data URL.
 */
export function loadImageFromUrl(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Failed to load image"));
    image.src = src;
  });
}

/**
 * Reads an uploaded image File into a data URL and decoded HTMLImageElement.
 */
export function readImageFile(file: File): Promise<LoadedImageData> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async () => {
      const dataUrl = reader.result;
      if (typeof dataUrl !== "string") {
        reject(new Error("Unexpected file reader result"));
        return;
      }

      try {
        const image = await loadImageFromUrl(dataUrl);
        resolve({ dataUrl, image });
      } catch (error) {
        reject(error);
      }
    };

    reader.onerror = () => {
      reject(reader.error ?? new Error("Failed to read file"));
    };

    reader.readAsDataURL(file);
  });
}

/**
 * Triggers a browser download for a data URL image.
 */
export function downloadImage(
  dataUrl: string,
  { name = "img", extension = "jpg" }: { name?: string; extension?: string } = {}
): void {
  const link = document.createElement("a");
  link.style.display = "none";
  link.href = dataUrl;
  link.download = `${name}.${extension}`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
