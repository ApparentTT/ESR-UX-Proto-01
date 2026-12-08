type Props = {
  title: string;
  subtitle: string;
};

export function ResultsHeader({ title, subtitle }: Props) {
  return (
    <div className="py-5 md:py-6">
      <div className="min-w-0">
        <h1 className="text-lg font-semibold leading-snug md:text-[22px]" aria-live="polite">
          {title}
        </h1>
        <p className="mt-1 text-[13px] text-muted-surface md:text-sm">{subtitle}</p>
      </div>
    </div>
  );
}
