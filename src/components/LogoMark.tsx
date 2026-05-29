type Props = { size?: number; mono?: boolean };

export default function LogoMark({ size = 56, mono = false }: Props) {
  const c = mono ? '#fff' : '#00B4E5';
  const m = mono ? '#fff' : '#E91A8C';
  const y = mono ? '#fff' : '#F2B71D';
  const k = mono ? '#fff' : '#111111';
  const sw = 14;
  const ring = (cx: number, color: string) => (
    <polygon
      transform={`translate(${cx},80)`}
      points="0,-60 60,0 0,60 -60,0"
      fill="none"
      stroke={color}
      strokeWidth={sw}
      strokeLinejoin="miter"
    />
  );
  return (
    <svg
      viewBox="0 0 480 160"
      width={(size * 480) / 160}
      height={size}
      aria-label="Gráfica D&D"
    >
      {ring(80, c)}
      {ring(180, m)}
      {ring(280, y)}
      {ring(380, k)}
    </svg>
  );
}
