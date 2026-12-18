/** The DoopDrex mark for generated images (social cards, icons). */
export function LogoMark({ size, light = "#f2eef7" }: { size: number; light?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 277 277">
      <path d="M66.5 159.5L0 93V0H66.5V159.5Z" fill="#9b5cf0" />
      <path fill={light} d="M97.5 67V0H149C257.4 11.6 279.333 104.333 276.5 149C264.9 244.6 189.667 273.833 153.5 276.5H0L67 209.5H149.5C170.167 206.5 211.2 188.2 210 139C208.8 89.8 169.167 70.5 149.5 67H97.5Z" />
    </svg>
  );
}
