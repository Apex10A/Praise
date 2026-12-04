export default function SectionHeading({
  title,
  children,
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:mb-12">
      <h2 className="display text-[clamp(3rem,7vw,5.5rem)]">{title}</h2>
      {children && <p className="max-w-2xl text-xl">{children}</p>}
    </div>
  );
}
