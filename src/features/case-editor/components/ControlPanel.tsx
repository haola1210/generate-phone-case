import { ChangeEvent } from "react";
import {
  Alert,
  Box,
  Button,
  Divider,
  FormControl,
  FormControlLabel,
  IconButton,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
  Slider,
  Stack,
  Switch,
  Tooltip,
  Typography,
} from "@mui/material";
import CloudUploadOutlinedIcon from "@mui/icons-material/CloudUploadOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import DownloadIcon from "@mui/icons-material/Download";
import AutoFixHighIcon from "@mui/icons-material/AutoFixHigh";
import WallpaperOutlinedIcon from "@mui/icons-material/WallpaperOutlined";
import { LOGO_OPTIONS, LogoType } from "../../../constants/logos";

interface ControlPanelProps {
  hasImage: boolean;
  zoom: number;
  logo: LogoType;
  showBackground: boolean;
  bgFileName: string | null;
  exportedImageUrl: string | null;
  isExporting: boolean;
  errorMessage: string | null;
  onSelectCaseFile: (file: File) => void;
  onResetCaseImage: () => void;
  onZoomChange: (zoom: number) => void;
  onLogoChange: (logo: LogoType) => void;
  onToggleBackground: (enabled: boolean) => void;
  onSelectBackgroundFile: (file: File) => void;
  onGenerateImage: () => void;
  onDownloadImage: () => void;
}

function ControlPanel({
  hasImage,
  zoom,
  logo,
  showBackground,
  bgFileName,
  exportedImageUrl,
  isExporting,
  errorMessage,
  onSelectCaseFile,
  onResetCaseImage,
  onZoomChange,
  onLogoChange,
  onToggleBackground,
  onSelectBackgroundFile,
  onGenerateImage,
  onDownloadImage,
}: ControlPanelProps) {
  const handleFileInput =
    (callback: (file: File) => void) =>
    (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        callback(file);
      }
      event.target.value = "";
    };

  const handleSelectLogo = (event: SelectChangeEvent<LogoType>) => {
    onLogoChange(event.target.value as LogoType);
  };

  return (
    <Stack spacing={2.5}>
      <Box>
        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
          1. Case Artwork
        </Typography>
        <Stack direction="row" spacing={1} alignItems="center">
          <Button
            component="label"
            variant="outlined"
            startIcon={<CloudUploadOutlinedIcon />}
            fullWidth
          >
            {hasImage ? "Change image" : "Upload image"}
            <input
              type="file"
              accept="image/*"
              hidden
              onChange={handleFileInput(onSelectCaseFile)}
            />
          </Button>
          {hasImage && (
            <Tooltip title="Remove image">
              <IconButton
                color="error"
                size="small"
                onClick={onResetCaseImage}
                aria-label="Remove image"
              >
                <DeleteOutlineIcon />
              </IconButton>
            </Tooltip>
          )}
        </Stack>

        {hasImage && (
          <Box sx={{ mt: 2 }}>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <Typography variant="caption" color="text.secondary">
                Zoom
              </Typography>
              <Typography variant="caption" fontWeight={600}>
                {Math.round(zoom * 100)}%
              </Typography>
            </Box>
            <Slider
              min={100}
              max={500}
              value={Math.round(zoom * 100)}
              aria-label="Zoom"
              valueLabelDisplay="auto"
              valueLabelFormat={(val) => `${val}%`}
              onChange={(_event, value) => {
                if (typeof value === "number") {
                  onZoomChange(value / 100);
                }
              }}
            />
          </Box>
        )}
      </Box>

      <Divider />

      <Box>
        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
          2. Brand Logo
        </Typography>
        <FormControl fullWidth size="small">
          <InputLabel id="logo-select-label">Logo</InputLabel>
          <Select
            labelId="logo-select-label"
            id="logo-select"
            value={logo}
            label="Logo"
            onChange={handleSelectLogo}
          >
            {LOGO_OPTIONS.map((option) => (
              <MenuItem key={option.id} value={option.id}>
                {option.label}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Divider />

      <Box>
        <Typography variant="subtitle2" fontWeight={600} gutterBottom>
          3. Background Overlay
        </Typography>
        <FormControlLabel
          control={
            <Switch
              color="warning"
              checked={showBackground}
              onChange={(event) => onToggleBackground(event.target.checked)}
            />
          }
          label="Enable background mask"
        />

        {showBackground && (
          <Box sx={{ mt: 1 }}>
            <Button
              component="label"
              variant="outlined"
              color="warning"
              size="small"
              startIcon={<WallpaperOutlinedIcon />}
              fullWidth
            >
              {bgFileName ? `BG: ${bgFileName}` : "Upload background"}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={handleFileInput(onSelectBackgroundFile)}
              />
            </Button>
          </Box>
        )}
      </Box>

      <Divider />

      <Stack spacing={1.5}>
        <Button
          variant="contained"
          color="primary"
          startIcon={<AutoFixHighIcon />}
          onClick={onGenerateImage}
          disabled={isExporting}
          fullWidth
        >
          {isExporting ? "Generating..." : "Generate combined image"}
        </Button>

        {exportedImageUrl && (
          <Button
            variant="contained"
            color="success"
            startIcon={<DownloadIcon />}
            onClick={onDownloadImage}
            fullWidth
          >
            Download sample image
          </Button>
        )}
      </Stack>

      {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
    </Stack>
  );
}

export default ControlPanel;
