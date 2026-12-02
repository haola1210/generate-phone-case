import { MutableRefObject, useCallback, useEffect, useRef, useState } from "react";
import { Area, Point } from "react-easy-crop/types";
import { CASE_DIMENSIONS } from "../../../constants/caseDimensions";

const DEFAULT_CROP: Point = { x: 0, y: 0 };
const DEFAULT_ZOOM = 1;

function drawPlaceholderCanvas(canvas: HTMLCanvasElement): void {
  canvas.width = CASE_DIMENSIONS.cropSize.width;
  canvas.height = CASE_DIMENSIONS.cropSize.height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "lightgray";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawCroppedImageToCanvas(
  canvas: HTMLCanvasElement,
  sourceImage: HTMLImageElement,
  cropPixels: Area
): void {
  const targetWidth = Math.max(
    CASE_DIMENSIONS.cropSize.width,
    Math.round(cropPixels.width)
  );
  const targetHeight = Math.max(
    CASE_DIMENSIONS.cropSize.height,
    Math.round(cropPixels.height)
  );

  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext("2d");
  if (!ctx || !targetWidth || !targetHeight) return;

  ctx.clearRect(0, 0, targetWidth, targetHeight);
  ctx.drawImage(
    sourceImage,
    cropPixels.x,
    cropPixels.y,
    cropPixels.width,
    cropPixels.height,
    0,
    0,
    targetWidth,
    targetHeight
  );
}

export function useCaseCrop(
  imageSrc: string | null,
  imageElementRef: MutableRefObject<HTMLImageElement | null>
) {
  const [crop, setCrop] = useState<Point>(DEFAULT_CROP);
  const [zoom, setZoom] = useState<number>(DEFAULT_ZOOM);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!imageSrc && canvasRef.current) {
      drawPlaceholderCanvas(canvasRef.current);
    }
  }, [imageSrc]);

  const onCropComplete = useCallback(
    (_croppedArea: Area, croppedAreaPixels: Area) => {
      if (!imageSrc || !canvasRef.current || !imageElementRef.current) return;
      drawCroppedImageToCanvas(
        canvasRef.current,
        imageElementRef.current,
        croppedAreaPixels
      );
    },
    [imageSrc, imageElementRef]
  );

  const resetCrop = useCallback(() => {
    setCrop(DEFAULT_CROP);
    setZoom(DEFAULT_ZOOM);
  }, []);

  return {
    crop,
    setCrop,
    zoom,
    setZoom,
    canvasRef,
    onCropComplete,
    resetCrop,
  };
}
