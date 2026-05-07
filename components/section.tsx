export function Section({
  eyebrow,
  title,
  text,
  children,
  id
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  children?: React.ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.2em] text-electric">{eyebrow}</p> : null}
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-5xl">{title}</h2>
          {text ? <p className="mt-4 text-lg leading-8 text-white/66">{text}</p> : null}
        </div>
        {children ? <div className="mt-10">{children}</div> : null}
      </div>
    </section>
  );
}
