import Cropper from "react-easy-crop";
import { Area, Point } from "react-easy-crop/types";
import { Box, Typography } from "@mui/material";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";
import { CASE_DIMENSIONS } from "../../../constants/caseDimensions";
import { ImageDimensions } from "../hooks/useCaseImage";

interface ImageCropperPanelProps {
  imageSrc: string | null;
  imageSize: ImageDimensions;
  fileName: string | null;
  crop: Point;
  zoom: number;
  onCropChange: (location: Point) => void;
  onZoomChange: (zoom: number) => void;
  onCropComplete: (croppedArea: Area, croppedAreaPixels: Area) => void;
}

function ImageCropperPanel({
  imageSrc,
  imageSize,
  fileName,
  crop,
  zoom,
  onCropChange,
  onZoomChange,
  onCropComplete,
}: ImageCropperPanelProps) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 1,
      }}
    >
      <Box
        sx={{
          width: CASE_DIMENSIONS.cropSection.width,
          height: CASE_DIMENSIONS.cropSection.height,
          position: "relative",
          borderRadius: 2,
          overflow: "hidden",
          bgcolor: imageSrc ? "grey.900" : "grey.100",
          border: imageSrc ? "1px solid" : "2px dashed",
          borderColor: imageSrc ? "divider" : "grey.300",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {imageSrc ? (
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            maxZoom={5}
            cropShape="rect"
            objectFit="contain"
            cropSize={CASE_DIMENSIONS.cropSize}
            onCropChange={onCropChange}
            onCropComplete={onCropComplete}
            onZoomChange={onZoomChange}
          />
        ) : (
          <Box sx={{ textAlign: "center", px: 2, color: "text.secondary" }}>
            <ImageOutlinedIcon sx={{ fontSize: 40, mb: 1, opacity: 0.6 }} />
            <Typography variant="body2">
              Upload an image to start cropping
            </Typography>
          </Box>
        )}
      </Box>

      {imageSize.width > 0 && imageSize.height > 0 && (
        <Typography variant="caption" color="text.secondary" textAlign="center">
          {fileName ? `${fileName} — ` : ""}
          {imageSize.width} x {imageSize.height} px
        </Typography>
      )}
    </Box>
  );
}

export default ImageCropperPanel;
