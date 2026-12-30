import { type ReactNode } from 'react';

interface EmberBannerProps {
  kicker: string;
  titlePrefix?: string;
  titleAccent: string;
  subtitle: string;
  backgroundImage: string;
  rightSlot?: ReactNode;
}

const SPARKS = [
  { left: '8%', top: '24%', size: 'h-2 w-2', delay: '0s' },
  { left: '19%', top: '68%', size: 'h-2.5 w-2.5', delay: '0.7s' },
  { left: '34%', top: '18%', size: 'h-1.5 w-1.5', delay: '1.3s' },
  { left: '47%', top: '76%', size: 'h-2 w-2', delay: '0.4s' },
  { left: '61%', top: '26%', size: 'h-2.5 w-2.5', delay: '1.1s' },
  { left: '74%', top: '62%', size: 'h-2 w-2', delay: '1.8s' },
  { left: '85%', top: '22%', size: 'h-2.5 w-2.5', delay: '0.9s' },
  { left: '92%', top: '74%', size: 'h-1.5 w-1.5', delay: '1.5s' },
];

export function EmberBanner({
  kicker,
  titlePrefix,
  titleAccent,
  subtitle,
  backgroundImage,
  rightSlot,
}: EmberBannerProps) {
  return (
    <div className="relative overflow-hidden border-b border-[#F5B800]/25 bg-[#0F0C08] py-12 text-white sm:py-16">
      {/* Crisp Background Photography */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <img
          src={backgroundImage}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-38 scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F0C08] via-[#0F0C08]/80 to-[#0F0C08]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F0C08] via-transparent to-[#0F0C08]/60" />
      </div>

      {/* Floating Glowing Golden Sparks */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {SPARKS.map((spark, idx) => (
          <span
            key={idx}
            style={{
              left: spark.left,
              top: spark.top,
              animationDelay: spark.delay,
            }}
            className={`animate-banner-particle absolute ${spark.size} rounded-full bg-[#F5B800] shadow-[0_0_14px_4px_rgba(245,184,0,0.8)]`}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-7xl flex-col gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="max-w-2xl space-y-2.5 animate-hero-enter">
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-[#F5B800]">
            {kicker}
          </div>
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl lg:text-6xl">
            {titlePrefix && <span className="text-white">{titlePrefix} </span>}
            <span className="text-[#F5B800]">{titleAccent}</span>
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-stone-200 sm:text-base">
            {subtitle}
          </p>
        </div>

        {rightSlot && <div className="shrink-0 animate-hero-enter-delay-1">{rightSlot}</div>}
      </div>
    </div>
  );
}
