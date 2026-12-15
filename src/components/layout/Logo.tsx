type Props = { size?: number; className?: string };

/** DoopDrex mark. The violet stem stays fixed, the "D" follows the text colour. */
export function Logo({ size = 22, className }: Props) {
  return (
    <svg width={size} height={size} viewBox="0 0 277 277" aria-hidden="true" className={className}>
      <path d="M66.5 159.5L0 93V0H66.5V159.5Z" fill="#6317B5" />
      <path
        fill="currentColor"
        d="M97.5 67V0H149C257.4 11.6 279.333 104.333 276.5 149C264.9 244.6 189.667 273.833 153.5 276.5H0L67 209.5H149.5C170.167 206.5 211.2 188.2 210 139C208.8 89.8 169.167 70.5 149.5 67H97.5Z"
      />
    </svg>
  );
}
