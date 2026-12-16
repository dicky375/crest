import type { LandmarkIcon as IconName } from "../data";

interface Props {
  name: IconName;
}

export function LandmarkIcon({ name }: Props) {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      fill="none"
      stroke="var(--peach)"
      strokeWidth="2.5"
      aria-hidden="true"
    >
      {name === "wall" && (
        <>
          <path d="M4 44 V24 h8 v-6 h8 v6 h8 v-6 h8 v6 h8 v-6 h8 v6 h4 V44 Z" />
          <path d="M22 44 v-10 a6 6 0 0 1 12 0 v10" />
        </>
      )}
      {name === "palace" && (
        <>
          <rect x="8" y="26" width="40" height="20" />
          <path d="M8 26 q20 -22 40 0" />
          <path d="M28 6 v8" />
          <rect x="24" y="34" width="8" height="12" />
        </>
      )}
      {name === "market" && (
        <>
          <path d="M6 24 L28 8 L50 24" />
          <path d="M10 24 V46 H46 V24" />
          <path d="M18 46 V32 h8 v14 M30 46 V32 h8 v14" />
        </>
      )}
      {name === "dye" && (
        <>
          <circle cx="16" cy="16" r="8" />
          <circle cx="40" cy="16" r="8" />
          <circle cx="16" cy="40" r="8" />
          <circle cx="40" cy="40" r="8" />
        </>
      )}
      {name === "museum" && (
        <>
          <path d="M6 20 L28 8 L50 20 Z" />
          <path d="M12 24 V44 M24 24 V44 M32 24 V44 M44 24 V44" />
          <path d="M6 48 H50" />
        </>
      )}
      {name === "university" && (
        <>
          <path d="M4 22 L28 8 L52 22 Z" />
          <path d="M10 26 V42 M20 26 V42 M30 26 V42 M40 26 V42 M48 26 V42" />
          <path d="M4 46 H52" />
        </>
      )}
    </svg>
  );
}
