import { useCallback, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Chip,
  Paper,
  Toolbar,
  Typography,
} from "@mui/material";
import LogoutIcon from "@mui/icons-material/Logout";
import SmartphoneIcon from "@mui/icons-material/Smartphone";
import { CASE_DIMENSIONS } from "../../constants/caseDimensions";
import { DEFAULT_LOGO, LogoType } from "../../constants/logos";
import { useUserContext } from "../../context/UserContext";
import CasePreview from "./components/CasePreview";
import ControlPanel from "./components/ControlPanel";
import ImageCropperPanel from "./components/ImageCropperPanel";
import { useBackgroundCanvas } from "./hooks/useBackgroundCanvas";
import { useCaseCrop } from "./hooks/useCaseCrop";
import { useCaseExport } from "./hooks/useCaseExport";
import { useCaseImage } from "./hooks/useCaseImage";

function CaseEditorPage() {
  const { user, logout } = useUserContext();
  const [logo, setLogo] = useState<LogoType>(DEFAULT_LOGO);

  const {
    imageSrc,
    imageSize,
    fileName,
    imageError,
    imageElementRef,
    selectImageFile,
    resetImage,
  } = useCaseImage();

  const {
    crop,
    setCrop,
    zoom,
    setZoom,
    canvasRef,
    onCropComplete,
    resetCrop,
  } = useCaseCrop(imageSrc, imageElementRef);

  const {
    showBackground,
    setShowBackground,
    bgFileName,
    bgError,
    bgCanvasRef,
    bgDataCanvasRef,
    applyBackgroundFile,
  } = useBackgroundCanvas();

  const handleAfterDownload = useCallback(() => {
    setShowBackground(false);
  }, [setShowBackground]);

  const {
    previewRef,
    exportedImageUrl,
    isExporting,
    exportError,
    generateExportImage,
    downloadExportedImage,
    clearExportedImage,
  } = useCaseExport(handleAfterDownload);

  const handleSelectCaseFile = useCallback(
    async (file: File) => {
      clearExportedImage();
      await selectImageFile(file);
    },
    [clearExportedImage, selectImageFile]
  );

  const handleResetCaseImage = useCallback(() => {
    resetImage();
    resetCrop();
    clearExportedImage();
  }, [resetImage, resetCrop, clearExportedImage]);

  const handleLogoChange = useCallback(
    (nextLogo: LogoType) => {
      clearExportedImage();
      setLogo(nextLogo);
    },
    [clearExportedImage]
  );

  const handleToggleBackground = useCallback(
    (enabled: boolean) => {
      clearExportedImage();
      setShowBackground(enabled);
    },
    [clearExportedImage, setShowBackground]
  );

  const handleSelectBackgroundFile = useCallback(
    async (file: File) => {
      clearExportedImage();
      await applyBackgroundFile(file);
    },
    [clearExportedImage, applyBackgroundFile]
  );

  const combinedError = imageError || bgError || exportError;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#f5f7fa",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <AppBar position="static" color="inherit" elevation={1}>
        <Toolbar sx={{ justifyContent: "space-between", gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <SmartphoneIcon color="primary" />
            <Typography variant="h6" fontWeight={600}>
              Phone Case Generator
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Chip label={user} size="small" variant="outlined" />
            <Button
              size="small"
              color="inherit"
              startIcon={<LogoutIcon />}
              onClick={logout}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>

      <Box
        sx={{
          flex: 1,
          width: "100%",
          maxWidth: 1320,
          mx: "auto",
          p: { xs: 2, md: 3 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", lg: "380px 1fr" },
          gap: 3,
          alignItems: "start",
        }}
      >
        <Paper
          elevation={2}
          sx={{
            p: 3,
            borderRadius: 3,
            display: "flex",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <ImageCropperPanel
            imageSrc={imageSrc}
            imageSize={imageSize}
            fileName={fileName}
            crop={crop}
            zoom={zoom}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
          <ControlPanel
            hasImage={Boolean(imageSrc)}
            zoom={zoom}
            logo={logo}
            showBackground={showBackground}
            bgFileName={bgFileName}
            exportedImageUrl={exportedImageUrl}
            isExporting={isExporting}
            errorMessage={combinedError}
            onSelectCaseFile={handleSelectCaseFile}
            onResetCaseImage={handleResetCaseImage}
            onZoomChange={setZoom}
            onLogoChange={handleLogoChange}
            onToggleBackground={handleToggleBackground}
            onSelectBackgroundFile={handleSelectBackgroundFile}
            onGenerateImage={generateExportImage}
            onDownloadImage={downloadExportedImage}
          />
        </Paper>

        <Paper
          elevation={2}
          sx={{
            p: { xs: 2, md: 3 },
            borderRadius: 3,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 2,
            overflowX: "auto",
          }}
        >
          <Box sx={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="subtitle1" fontWeight={600}>
              Live Mockup Preview
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {CASE_DIMENSIONS.template.width} x {CASE_DIMENSIONS.template.height} px export canvas
            </Typography>
          </Box>

          <Box
            sx={{
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 2,
              overflow: "hidden",
              boxShadow: 1,
            }}
          >
            <CasePreview
              previewRef={previewRef}
              caseCanvasRef={canvasRef}
              bgCanvasRef={bgCanvasRef}
              bgDataCanvasRef={bgDataCanvasRef}
              logo={logo}
              showBackground={showBackground}
            />
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}

export default CaseEditorPage;
