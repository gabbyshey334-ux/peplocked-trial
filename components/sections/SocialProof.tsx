import { copy } from "@/constants/copy";

export default function SocialProof() {
  const { label, items, cta_prompt, cta_link } = copy.socialProof;

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <p className="mb-12 text-xs uppercase tracking-widest text-zinc-500">
          {label}
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {items.map((item) => (
            <article
              key={item.tag}
              className="rounded-sm border border-brand-border bg-brand-surface p-8 transition-colors duration-200 hover:border-zinc-700"
            >
              <span className="mb-4 inline-block text-xs font-medium uppercase tracking-wide text-brand-red">
                {item.tag}
              </span>
              <h3 className="mb-2 text-xl font-semibold text-white">
                {item.headline}
              </h3>
              <p className="text-sm leading-relaxed text-zinc-400">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-3">
          <p className="text-sm text-zinc-400">{cta_prompt}</p>
          <button
            type="button"
            className="font-medium text-brand-red transition-colors hover:text-red-400"
          >
            {cta_link}
          </button>
        </div>
      </div>
    </section>
  );
}
