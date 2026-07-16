type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  text?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, text, align = "left" }: SectionHeadingProps) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? <p className={align === "center" ? "eyebrow justify-center" : "eyebrow"}>{eyebrow}</p> : null}
      <h2 className="mt-4 font-display text-4xl font-semibold leading-[1.02] text-white sm:text-5xl lg:text-6xl">
        {title}
      </h2>
      {text ? <p className="mt-5 text-lg leading-8 text-steel">{text}</p> : null}
    </div>
  );
}
