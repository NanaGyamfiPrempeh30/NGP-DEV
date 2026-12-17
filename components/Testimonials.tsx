import type { Testimonial } from "@/content/schema";

// Server component. Renders nothing when the list is empty, so the heading never stands alone.
export function Testimonials({ items }: { items: Testimonial[] }) {
  if (items.length === 0) return null;
  return (
    <section aria-labelledby="testimonials">
      <h2 id="testimonials">What people I worked with say</h2>
      <ul role="list" className="entries">
        {items.map((item) => (
          <li className="entry" key={`${item.name}-${item.company}`}>
            <p className="when">{item.relationship}</p>
            <figure className="testimonial">
              <blockquote>
                <p>{item.quote}</p>
              </blockquote>
              <figcaption>
                <span className="testimonial-name">
                  {item.profileUrl ? <a href={item.profileUrl}>{item.name}</a> : item.name}
                </span>
                <span className="meta">
                  {item.role}, {item.company}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
