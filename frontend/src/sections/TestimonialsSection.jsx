const TESTIMONIALS = [];

export default function TestimonialsSection() {
  if (TESTIMONIALS.length === 0) return null;

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="container-wide">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow eyebrow-line justify-center text-royal">Parent testimonials</p>
          <h2 className="mt-5 font-display text-3xl text-navy sm:text-4xl">
            In the words of our families.
          </h2>
        </div>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <figure key={testimonial.name} className="rounded-2xl bg-cream p-6">
              <blockquote className="text-sm leading-7 text-ink/70">
                “{testimonial.quote}”
              </blockquote>
              <figcaption className="mt-4 text-[11px] font-bold uppercase tracking-[0.14em] text-navy/60">
                {testimonial.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
