export interface CardPill {
  label: string;
  variant: "muted" | "accent";
}

interface ReferenceCardProps {
  pills: CardPill[];
  circleText: string;
  title: string;
  description: string;
  showChevron?: boolean;
  compact?: boolean;
}

export function ReferenceCard({
  pills,
  circleText,
  title,
  description,
  showChevron = true,
  compact = false,
}: ReferenceCardProps) {
  return (
    <article
      className={`reference-card flex flex-col ${
        compact
          ? "gap-3 rounded-[18px] p-4 sm:p-[18px]"
          : "gap-3.5 rounded-[22px] p-5 sm:px-[22px] sm:py-5"
      }`}
    >
      <div className="flex flex-wrap items-center gap-2">
        {pills.map((pill) => (
          <span
            key={pill.label}
            className={`${
              pill.variant === "accent" ? "pill-accent" : "pill-muted"
            } rounded-full px-3 py-[5px] text-[11.5px] font-semibold leading-none`}
          >
            {pill.label}
          </span>
        ))}
      </div>

      <div
        className={`flex items-center ${compact ? "gap-3" : "gap-4"}`}
      >
        <div
          className={`circle-badge flex shrink-0 items-center justify-center rounded-full font-extrabold ${
            compact
              ? "h-[46px] w-[46px] text-[14px]"
              : "h-[52px] w-[52px] text-[15px] sm:h-[56px] sm:w-[56px] sm:text-[16px]"
          }`}
        >
          {circleText}
        </div>

        <div className="min-w-0 flex-1">
          <h3
            className={`font-bold tracking-[-0.2px] text-[#18181b] ${
              compact ? "mb-0.5 text-[16px]" : "mb-1 text-[17px] sm:text-[19px]"
            }`}
          >
            {title}
          </h3>
          <p
            className={`leading-[1.5] text-[#52525b] ${
              compact ? "text-[12.5px]" : "text-[13px] sm:text-[13.5px]"
            }`}
          >
            {description}
          </p>
        </div>

        {showChevron && (
          <span
            aria-hidden="true"
            className="shrink-0 pl-1 text-[22px] font-medium leading-none text-[#71717a]"
          >
            ›
          </span>
        )}
      </div>
    </article>
  );
}
