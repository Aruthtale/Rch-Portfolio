interface MarqueeProps {
  items: string[];
  speed?: number;
  direction?: "left" | "right";
  className?: string;
}

export default function Marquee({
  items,
  direction = "left",
  className = "",
}: MarqueeProps) {
  const doubled = [...items, ...items, ...items, ...items];

  return (
    <div className={`overflow-hidden border-y-[3px] border-ink py-3 ${className}`}>
      <div
        className="flex whitespace-nowrap"
        style={{
          animation: `marquee 25s linear infinite ${direction === "right" ? "reverse" : ""}`,
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center font-jakarta font-black text-sm uppercase tracking-[0.15em] text-ink mx-6 select-none"
          >
            {item}
            <span className="ml-6 text-gold">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
