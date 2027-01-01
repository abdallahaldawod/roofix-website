type FAQItem = { question: string; answer: string };

/** Native disclosure, so answers work without JavaScript and are found by page search. */
export default function FAQAccordion({ items }: { items: FAQItem[] }) {
  return (
    <div className="border-t-2 border-ink">
      {items.map((item, i) => (
        <details key={item.question} name="faq" open={i === 0} className="group border-b border-line">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-bold [&::-webkit-details-marker]:hidden">
            {item.question}
            <svg className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth={3} viewBox="0 0 24 24" aria-hidden>
              <path d="M3 8l9 9 9-9" />
            </svg>
          </summary>
          <p className="max-w-[40rem] pb-6 leading-relaxed text-slate">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
