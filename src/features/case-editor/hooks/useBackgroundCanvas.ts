import { useCallback, useEffect, useRef, useState } from "react";
import layer3 from "../../../assets/Layer_3.png";
import { loadImageFromUrl, readImageFile } from "../../../utils/file";

const BG_ALPHA_OPACITY = 155;
const BG_COLOR_DARKEN_OFFSET = 150;

function mergeBackgroundCanvases(
  targetCanvas: HTMLCanvasElement,
  sourceCanvas: HTMLCanvasElement
): void {
  const targetCtx = targetCanvas.getContext("2d");
  const sourceCtx = sourceCanvas.getContext("2d");
  const width = targetCanvas.width;
  const height = targetCanvas.height;

  if (!targetCtx || !sourceCtx || !width || !height) return;

  const targetData = targetCtx.getImageData(0, 0, width, height);
  const sourceData = sourceCtx.getImageData(0, 0, width, height);
  const totalBytes = targetData.height * targetData.width * 4;

  for (let i = 3; i < totalBytes; i += 4) {
    if (targetData.data[i] === 0) {
      sourceData.data[i] = 0;
    } else {
      sourceData.data[i] = BG_ALPHA_OPACITY;
      sourceData.data[i - 3] -= BG_COLOR_DARKEN_OFFSET;
      sourceData.data[i - 2] -= BG_COLOR_DARKEN_OFFSET;
      sourceData.data[i - 1] -= BG_COLOR_DARKEN_OFFSET;
    }
  }

  targetCtx.putImageData(sourceData, 0, 0);
}

export function useBackgroundCanvas() {
  const [showBackground, setShowBackground] = useState(false);
  const [bgFileName, setBgFileName] = useState<string | null>(null);
  const [bgError, setBgError] = useState<string | null>(null);
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const bgDataCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!showBackground) {
      setBgFileName(null);
      setBgError(null);
      return;
    }

    let cancelled = false;

    loadImageFromUrl(layer3)
      .then((maskImage) => {
        if (cancelled) return;
        const bgCanvas = bgCanvasRef.current;
        const bgDataCanvas = bgDataCanvasRef.current;
        if (!bgCanvas || !bgDataCanvas) return;

        const width = maskImage.naturalWidth;
        const height = maskImage.naturalHeight;

        bgCanvas.width = width;
        bgCanvas.height = height;
        bgDataCanvas.width = width;
        bgDataCanvas.height = height;

        const ctx = bgCanvas.getContext("2d");
        ctx?.drawImage(maskImage, 0, 0);
      })
      .catch(() => {
        if (!cancelled) {
          setBgError("Failed to initialize background mask");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [showBackground]);

  const applyBackgroundFile = useCallback(async (file: File) => {
    setBgError(null);
    const targetCanvas = bgCanvasRef.current;
    const sourceCanvas = bgDataCanvasRef.current;
    if (!targetCanvas || !sourceCanvas) return;

    try {
      const { image } = await readImageFile(file);
      const ctx = sourceCanvas.getContext("2d");
      const { width, height } = sourceCanvas;
      if (!ctx || !width || !height) return;

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(image, 0, 0, image.width, image.height, 0, 0, width, height);
      mergeBackgroundCanvases(targetCanvas, sourceCanvas);
      setBgFileName(file.name);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to load background image";
      setBgError(message);
    }
  }, []);

  return {
    showBackground,
    setShowBackground,
    bgFileName,
    bgError,
    bgCanvasRef,
    bgDataCanvasRef,
    applyBackgroundFile,
  };
}
