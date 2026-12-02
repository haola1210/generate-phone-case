import { useCallback, useRef, useState } from "react";
import domtoimage from "dom-to-image-more";
import { downloadImage } from "../../../utils/file";

export function useCaseExport(onAfterDownload?: () => void) {
  const previewRef = useRef<HTMLDivElement | null>(null);
  const [exportedImageUrl, setExportedImageUrl] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const generateExportImage = useCallback(async () => {
    if (!previewRef.current) return;

    setIsExporting(true);
    setExportError(null);
    try {
      const dataUrl: string = await domtoimage.toPng(previewRef.current);
      setExportedImageUrl(dataUrl);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : "Failed to generate image";
      setExportError(message);
    } finally {
      setIsExporting(false);
    }
  }, []);

  const downloadExportedImage = useCallback(() => {
    if (!exportedImageUrl) return;
    downloadImage(exportedImageUrl, { name: "sample-case", extension: "png" });
    setExportedImageUrl(null);
    onAfterDownload?.();
  }, [exportedImageUrl, onAfterDownload]);

  const clearExportedImage = useCallback(() => {
    setExportedImageUrl(null);
    setExportError(null);
  }, []);

  return {
    previewRef,
    exportedImageUrl,
    isExporting,
    exportError,
    generateExportImage,
    downloadExportedImage,
    clearExportedImage,
  };
}
