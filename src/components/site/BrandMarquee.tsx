import { partnerBrands } from "@/data/site";

export function BrandMarquee() {
  return (
    <section
      aria-label="Trusted By Clients and Brands"
      className="border-y border-border/70 bg-background py-14 lg:py-16"
    >
      <div className="container-x text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-foreground sm:text-sm">
          Trusted By
        </p>
        <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-wide text-foreground sm:text-4xl">
          Clients &amp; Brands
        </h2>
      </div>

      <div
        className="brand-marquee-wrap relative mt-10 overflow-hidden"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="animate-brand-marquee items-center">
          {[0, 1].map((dup) => (
            <ul
              key={dup}
              aria-hidden={dup === 1}
              className="flex shrink-0 items-center gap-10 pr-10 sm:gap-14 sm:pr-14 lg:gap-16 lg:pr-16"
            >
              {partnerBrands.map((brand) => (
                <li
                  key={`${dup}-${brand.name}`}
                  className="flex h-16 shrink-0 items-center justify-center px-2"
                >
                  <img
                    src={brand.logo}
                    alt={dup === 0 ? brand.name : ""}
                    title={brand.name}
                    loading="lazy"
                    className="h-9 w-auto max-w-[140px] object-contain opacity-75 grayscale transition-all duration-300 hover:opacity-100 hover:grayscale-0 sm:h-11 sm:max-w-[165px]"
                  />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
