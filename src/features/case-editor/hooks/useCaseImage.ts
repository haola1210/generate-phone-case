import { useCallback, useRef, useState } from "react";
import { readImageFile } from "../../../utils/file";

export interface ImageDimensions {
  width: number;
  height: number;
}

const INITIAL_SIZE: ImageDimensions = { width: 0, height: 0 };

export function useCaseImage() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [imageSize, setImageSize] = useState<ImageDimensions>(INITIAL_SIZE);
  const [fileName, setFileName] = useState<string | null>(null);
  const [imageError, setImageError] = useState<string | null>(null);
  const imageElementRef = useRef<HTMLImageElement | null>(null);

  const selectImageFile = useCallback(async (file: File) => {
    setImageError(null);
    try {
      const { dataUrl, image } = await readImageFile(file);
      imageElementRef.current = image;
      setImageSize({ width: image.width, height: image.height });
      setFileName(file.name);
      setImageSrc(dataUrl);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to load image";
      setImageError(message);
    }
  }, []);

  const resetImage = useCallback(() => {
    imageElementRef.current = null;
    setImageSrc(null);
    setImageSize(INITIAL_SIZE);
    setFileName(null);
    setImageError(null);
  }, []);

  return {
    imageSrc,
    imageSize,
    fileName,
    imageError,
    imageElementRef,
    selectImageFile,
    resetImage,
  };
}
