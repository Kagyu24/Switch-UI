import React from "react";

// The four-square "All Software" icon.
export const GridIcon = ({ size = 28 }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="#fff" aria-hidden="true">
    <rect x="0" y="0" width="28" height="28" rx="3" />
    <rect x="34" y="0" width="28" height="28" rx="3" />
    <rect x="0" y="34" width="28" height="28" rx="3" />
    <rect x="34" y="34" width="28" height="28" rx="3" />
  </svg>
);
