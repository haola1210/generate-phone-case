import dinoLogo from "../assets/dino.svg";
import kanoLogo from "../assets/kano.png";

export type LogoType = "dino" | "kano";

export interface LogoOption {
  id: LogoType;
  label: string;
  src: string;
}

export const LOGO_OPTIONS: readonly LogoOption[] = [
  { id: "dino", label: "Dinotaku", src: dinoLogo },
  { id: "kano", label: "Kanokun", src: kanoLogo },
] as const;

export const LOGO_MAP: Record<LogoType, string> = {
  dino: dinoLogo,
  kano: kanoLogo,
};

export const DEFAULT_LOGO: LogoType = "kano";
