export default function HoverBorder({ rx = 9999 }: { rx?: number }) {
  return (
    <svg
      aria-hidden="true"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none" }}
    >
      <rect x="0" y="0" width="100%" height="100%" rx={rx} pathLength="100" className="hover-border-rect" />
    </svg>
  );
}
