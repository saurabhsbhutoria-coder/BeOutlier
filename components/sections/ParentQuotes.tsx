import type { Testimonial } from "@/content/testimonials";

/** Written parent testimonials as quiet cards. Renders nothing while the list is empty. */
export function ParentQuotes({ items }: { items: Testimonial[] }) {
  if (!items.length) return null;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((t) => (
        <li key={`${t.parent}-${t.child}`} className="flex h-full flex-col rounded-[22px] bg-white p-7 text-ink sm:p-8">
          <span className="display text-6xl leading-none text-mint" aria-hidden="true">
            &ldquo;
          </span>
          <blockquote className="mt-2 flex-1 text-lg leading-relaxed">{t.quote}</blockquote>
          <div className="mt-6 border-t border-ink/15 pt-4">
            <p className="font-semibold">{t.parent}</p>
            <p className="text-sm text-ink-muted">
              Parent of {t.child}
              {t.detail ? `. ${t.detail}` : ""}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
