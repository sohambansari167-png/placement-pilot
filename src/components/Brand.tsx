import { Compass } from "lucide-react";

interface BrandProps {
  compact?: boolean;
}

export function Brand({ compact = false }: BrandProps) {
  return (
    <a className="brand" href="#/" aria-label="PlacementPilot home">
      <span className="brand-mark"><Compass size={19} strokeWidth={2.2} /></span>
      {!compact && <span className="brand-name">placement<span>pilot</span></span>}
    </a>
  );
}
