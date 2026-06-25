import { FC } from "react";

export const DiamondLogo: FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} data-testid="img-diamond-logo">
      <polygon points="30,4 56,22 30,56 4,22" stroke="#C49A22" strokeWidth="2.5" fill="none"/>
      <polygon points="30,14 48,24 30,46 12,24" stroke="#C49A22" strokeWidth="1.5" fill="rgba(196,154,34,0.08)"/>
      <text x="30" y="34" textAnchor="middle" fontFamily="Cormorant Garamond,serif" fontSize="14" fontStyle="italic" fill="#C49A22" fontWeight="400">GG</text>
    </svg>
  );
};
