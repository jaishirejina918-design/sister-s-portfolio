interface TickerRibbonProps {
  items: { text: string; jp?: boolean; italic?: boolean }[];
  variant?: 'dark' | 'ivory' | 'vermilion';
  reverse?: boolean;
}

export function TickerRibbon({
  items,
  variant = 'dark',
  reverse = false,
}: TickerRibbonProps) {
  const styles =
    variant === 'vermilion'
      ? 'bg-[#C74335] text-[#F4EFE5] border-y border-[#A93428]'
      : variant === 'ivory'
        ? 'bg-[#F4EFE5] text-[#171719] border-y border-[#171719]/15'
        : 'bg-[#171719] text-[#F4EFE5] border-y border-[#F4EFE5]/12';

  const separatorColor =
    variant === 'vermilion'
      ? 'text-[#F4EFE5]/60'
      : variant === 'ivory'
        ? 'text-[#C74335]'
        : 'text-[#B8A078]';

  const renderGroup = (keyPrefix: string) => (
    <div className="flex shrink-0 items-center">
      {items.map((item, idx) => (
        <span key={`${keyPrefix}-${idx}`} className="inline-flex items-center">
          <span
            className={`px-5 text-sm tracking-[0.06em] md:px-7 md:text-base ${
              item.jp
                ? 'font-jp tracking-[0.18em]'
                : item.italic
                  ? 'font-editorial italic text-lg md:text-xl tracking-normal'
                  : 'font-display font-semibold tracking-[0.1em]'
            }`}
          >
            {item.text}
          </span>
          <span aria-hidden="true" className={`text-xs ${separatorColor}`}>
            ·
          </span>
        </span>
      ))}
    </div>
  );

  return (
    <div
      className={`yume-marquee w-full overflow-hidden py-4 select-none ${styles}`}
      aria-hidden="true"
    >
      <div className={reverse ? 'yume-marquee-track-reverse' : 'yume-marquee-track'}>
        {renderGroup('a')}
        {renderGroup('b')}
        {renderGroup('c')}
        {renderGroup('d')}
      </div>
    </div>
  );
}
