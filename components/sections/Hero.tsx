import Button from "@/components/ui/Button";
import { copy } from "@/constants/copy";

export default function Hero() {
  const { eyebrow, headline, subheadline, cta_primary, cta_secondary, disclaimer } =
    copy.hero;

  return (
    <section className="relative flex min-h-screen flex-col justify-center border-b border-brand-border">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-hero-radial"
      />
      <div className="relative mx-auto w-full max-w-hero px-6 text-center md:px-8 md:text-left">
        <p className="text-sm font-medium uppercase tracking-widest text-brand-red">
          {eyebrow}
        </p>
        <h1 className="mt-4 whitespace-pre-line text-5xl font-bold leading-none text-white md:text-7xl">
          {headline}
        </h1>
        <p className="mx-auto mt-4 max-w-lg text-lg text-zinc-400 md:mx-0">
          {subheadline}
        </p>
        <div className="mt-8 flex flex-col gap-4 md:flex-row">
          <Button variant="primary" size="lg">
            {cta_primary}
          </Button>
          <Button variant="secondary" size="lg">
            {cta_secondary}
          </Button>
        </div>
        <p className="mt-6 text-xs text-zinc-600">{disclaimer}</p>
      </div>
    </section>
  );
}
