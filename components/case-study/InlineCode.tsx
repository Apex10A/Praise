/** Renders `backticked` parts of a plain string as inline code. */
export default function InlineCode({ text }: { text: string }) {
  return text.split("`").map((part, index) =>
    index % 2 === 1 ? (
      <code key={index} className="font-mono text-[0.88em] text-grass">
        {part}
      </code>
    ) : (
      part
    )
  );
}
