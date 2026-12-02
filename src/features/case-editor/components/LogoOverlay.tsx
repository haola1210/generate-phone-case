import { CSSProperties } from "react";
import { CASE_DIMENSIONS } from "../../../constants/caseDimensions";
import { LOGO_MAP, LogoType } from "../../../constants/logos";

interface LogoOverlayProps {
  logo: LogoType;
}

const logoStyle: CSSProperties = {
  position: "relative",
  top: CASE_DIMENSIONS.logo.top,
  left: CASE_DIMENSIONS.logo.left,
  zIndex: CASE_DIMENSIONS.logo.zIndex,
  borderRadius: CASE_DIMENSIONS.logo.borderRadius,
  backgroundColor: "white",
  opacity: CASE_DIMENSIONS.logo.opacity,
};

function LogoOverlay({ logo }: LogoOverlayProps) {
  return <img src={LOGO_MAP[logo]} alt={`${logo} logo`} style={logoStyle} />;
}

export default LogoOverlay;
