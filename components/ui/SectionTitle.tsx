import type { ReactNode } from "react";

interface SectionTitleProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  action?: ReactNode;
  as?: "h2" | "h3";
}

export default function SectionTitle({
  title,
  description,
  align = "left",
  action,
  as = "h2",
}: SectionTitleProps) {
  const Heading = as;
  const alignment = align === "center" ? "text-center items-center" : "text-left items-start";

  return (
    <div className={`flex flex-col gap-5 ${alignment}`}>
      <div className="flex w-full flex-col gap-5 md:flex-row md:items-start md:justify-between">
        <Heading className="font-[var(--font-space-grotesk)] text-4xl font-semibold leading-tight text-zinc-100 md:text-6xl">
          {title}
        </Heading>
        {action}
      </div>
      {description ? (
        <p className="max-w-3xl text-lg leading-relaxed text-zinc-300 md:text-2xl">{description}</p>
      ) : null}
    </div>
  );
}
