import { CSSProperties, RefObject } from "react";
import pctFrame from "../../../assets/pct.png";
import { CASE_DIMENSIONS } from "../../../constants/caseDimensions";
import { LogoType } from "../../../constants/logos";
import LogoOverlay from "./LogoOverlay";

interface CasePreviewProps {
  previewRef: RefObject<HTMLDivElement>;
  caseCanvasRef: RefObject<HTMLCanvasElement>;
  bgCanvasRef: RefObject<HTMLCanvasElement>;
  bgDataCanvasRef: RefObject<HTMLCanvasElement>;
  logo: LogoType;
  showBackground: boolean;
}

const styles: Record<string, CSSProperties> = {
  template: {
    position: "relative",
    width: CASE_DIMENSIONS.template.width,
    height: CASE_DIMENSIONS.template.height,
    backgroundColor: "white",
  },
  caseContainer: {
    position: "relative",
    width: CASE_DIMENSIONS.caseContainer.width,
    height: "100%",
    margin: "auto",
  },
  frameImage: {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100%",
    objectFit: "scale-down",
    zIndex: 1,
  },
  targetCanvas: {
    position: "absolute",
    top: CASE_DIMENSIONS.targetCanvas.top,
    left: CASE_DIMENSIONS.targetCanvas.left,
    width: CASE_DIMENSIONS.targetCanvas.width,
    height: CASE_DIMENSIONS.targetCanvas.height,
  },
  overLayer: {
    position: "absolute",
    top: CASE_DIMENSIONS.overLayer.top,
    left: CASE_DIMENSIONS.overLayer.left,
    width: CASE_DIMENSIONS.overLayer.width,
    height: CASE_DIMENSIONS.overLayer.height,
    borderRadius: CASE_DIMENSIONS.overLayer.borderRadius,
    background:
      "linear-gradient(90deg, rgba(255, 255, 255, 0.25) 0%, rgba(0, 0, 0, 0.25) 100%)",
  },
  lightingOverlay: {
    position: "absolute",
    inset: 0,
    borderRadius: CASE_DIMENSIONS.overLayer.borderRadius,
    borderLeft: "3px solid #ffffff96",
    boxShadow: [
      "8px 0px 6px -6px rgb(255 255 255 / 62%) inset",
      "-7px 0px 6px -6px rgba(0, 0, 0, 0.81) inset",
      "0 -8px 6px -6px #77777794 inset",
      "0 7px 6px -6px rgba(255, 255, 255, 0.832) inset",
    ].join(", "),
    pointerEvents: "none",
  },
  bgContainer: {
    position: "absolute",
    inset: 0,
    zIndex: CASE_DIMENSIONS.bgLayerZIndex,
    pointerEvents: "none",
  },
  bgWrapper: {
    position: "relative",
    width: "100%",
    height: "100%",
    backgroundColor: "transparent",
  },
  bgCanvas: {
    width: "100%",
    height: "100%",
  },
  bgDataCanvas: {
    position: "absolute",
    inset: 0,
    width: "100%",
    height: "100%",
    display: "none",
  },
};

function CasePreview({
  previewRef,
  caseCanvasRef,
  bgCanvasRef,
  bgDataCanvasRef,
  logo,
  showBackground,
}: CasePreviewProps) {
  return (
    <div ref={previewRef} style={styles.template}>
      <div style={styles.caseContainer}>
        <img src={pctFrame} alt="Phone case frame" style={styles.frameImage} />
        <canvas ref={caseCanvasRef} style={styles.targetCanvas} />
        <div style={styles.overLayer}>
          <div style={styles.lightingOverlay} />
          <LogoOverlay logo={logo} />
        </div>
      </div>

      <div style={styles.bgContainer}>
        <div style={styles.bgWrapper}>
          {showBackground && (
            <>
              <canvas ref={bgCanvasRef} style={styles.bgCanvas} />
              <canvas ref={bgDataCanvasRef} style={styles.bgDataCanvas} />
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default CasePreview;
