import type { ReactNode } from "react";

type HeroCardProps = {
  imageUrl: string;
  alt: string;
  title?: string;
  children?: ReactNode;
  imageClassName?: string;
};

export default function HeroCard({
  imageUrl,
  alt,
  title,
  children,
  imageClassName = "",
}: HeroCardProps) {
  return (
    <section className="overflow-hidden rounded-3xl border border-white/70 bg-white/70 shadow-2xl backdrop-blur-md">
      <div className="relative">
        <img
          src={imageUrl}
          alt={alt}
          className={`h-[320px] w-full object-cover sm:h-[380px] ${imageClassName}`}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
      </div>

      <div className="space-y-4 p-6 sm:p-8">
        {title && (
          <h1 className="text-center text-2xl font-bold text-slate-800 sm:text-3xl">
            {title}
          </h1>
        )}

        {children}
      </div>
    </section>
  );
}