type Props = { start: string; emphasis: string; end?: string; breakAfterStart?: boolean };

/** "Start <em>emphasis</em> end", the signature title style. Spacing lives in the messages. */
export function Emphasis({ start, emphasis, end = "", breakAfterStart = false }: Props) {
  return (
    <>
      {start}
      {breakAfterStart && <br />}
      <em>{emphasis}</em>
      {end}
    </>
  );
}
