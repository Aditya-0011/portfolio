import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  href: string;
  title: string;
  summary: string;
  image: string;
  variant: "featured" | "wide" | "grid";
};

const LAYOUTS = {
  featured: {
    link: "grid items-center gap-8 lg:grid-cols-2",
    frame: "aspect-3/2",
    image: "p-4",
    heading: "text-2xl text-balance",
  },
  wide: {
    link: "grid items-center gap-6 md:grid-cols-[20rem_minmax(0,1fr)] md:gap-8",
    frame: "aspect-2/1",
    image: "",
    heading: "text-xl/8",
  },
  grid: {
    link: "block",
    frame: "mb-6 aspect-2/1",
    image: "",
    heading: "text-xl/8",
  },
} as const;

function Heading({
  featured,
  className,
  children,
}: {
  featured: boolean;
  className: string;
  children: ReactNode;
}) {
  return featured ? (
    <h2 className={className}>{children}</h2>
  ) : (
    <h3 className={className}>{children}</h3>
  );
}

export default function Card({ href, title, summary, image, variant }: Props) {
  const layout = LAYOUTS[variant];
  const featured = variant === "featured";

  return (
    <div className="group relative h-full rounded-2xl border border-white/5 bg-neutral-900/40 p-5 wrap-anywhere shadow-lg backdrop-blur-xl transition-[scale,box-shadow,border-color] duration-200 ease-out focus-within:border-emerald-500/30 hover:z-10 hover:scale-[1.02] hover:border-emerald-500/30 hover:shadow-[0_0_30px_rgba(16,185,129,0.1)]">
      <div className="pointer-events-none absolute inset-0 rounded-2xl bg-linear-to-br from-white/5 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
      <Link
        href={href}
        className={`relative z-10 rounded-xl focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:outline-none ${layout.link}`}
      >
        <div
          className={`relative overflow-hidden rounded-xl border border-white/5 bg-neutral-950/50 transition-colors duration-200 ease-out group-hover:border-emerald-500/20 ${layout.frame}`}
        >
          <Image
            alt=""
            src={image}
            width={600}
            height={400}
            className={`tech-img transition-transform duration-200 ease-out group-hover:scale-105 ${layout.image}`}
            unoptimized={image.endsWith(".svg")}
            loading={featured ? "eager" : "lazy"}
            fetchPriority={featured ? "high" : "auto"}
          />
        </div>
        <div>
          <Heading
            featured={featured}
            className={`border-b border-red-500/30 pb-3 font-bold tracking-tight text-white/90 transition-colors duration-300 group-hover:text-emerald-400 ${layout.heading}`}
          >
            {title}
          </Heading>
          <p className="mt-4 text-base/relaxed text-white/70 transition-colors duration-300 group-hover:text-white/80">
            {summary}
          </p>
        </div>
      </Link>
    </div>
  );
}
