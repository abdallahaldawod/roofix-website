type TestimonialCardProps = { quote: string; author: string; location?: string; rating?: number };

export default function TestimonialCard({ quote, author, location, rating = 5 }: TestimonialCardProps) {
  return (
    <figure className="flex flex-col">
      <div className="flex gap-1 text-accent" role="img" aria-label={`${rating} out of 5 stars`}>
        {Array.from({ length: rating }).map((_, i) => (
          <svg key={i} className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20" aria-hidden>
            <path d="M10 1l2.7 5.8 6.3.8-4.6 4.4 1.2 6.3L10 15.2l-5.6 3.1 1.2-6.3L1 7.6l6.3-.8z" />
          </svg>
        ))}
      </div>
      <blockquote className="mt-4 text-xl leading-relaxed">&ldquo;{quote}&rdquo;</blockquote>
      <figcaption className="mt-5 text-neutral-300">
        <span className="font-bold text-white">{author}</span>
        {location && `, ${location}`}
      </figcaption>
    </figure>
  );
}
