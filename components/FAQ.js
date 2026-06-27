import { faqs } from "../lib/content";

// Reusable FAQ section using native <details> (no JS needed).
export default function FAQ() {
  return (
    <div className="faq">
      {faqs.map((item, i) => (
        <details key={i} className="faq-item">
          <summary>{item.q}</summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
