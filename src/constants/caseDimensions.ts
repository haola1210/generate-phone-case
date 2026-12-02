export const CASE_DIMENSIONS = {
  template: {
    width: 800,
    height: 500,
  },
  caseContainer: {
    width: 333,
  },
  cropSize: {
    width: 185,
    height: 360,
  },
  cropSection: {
    width: 195,
    height: 370,
  },
  targetCanvas: {
    top: 105,
    left: 73,
    width: 185,
    height: 360,
  },
  overLayer: {
    top: 106,
    left: 74,
    width: 183,
    height: 358,
    borderRadius: 28,
  },
  logo: {
    top: "75%",
    left: "50%",
    zIndex: 1000,
    borderRadius: 20,
    opacity: 0.8,
  },
  bgLayerZIndex: 999,
} as const;
