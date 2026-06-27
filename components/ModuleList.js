import { courseModules } from "../lib/content";

// Reusable course module list (delivered inside Skool).
export default function ModuleList() {
  return (
    <ul className="module-list">
      {courseModules.map((m) => (
        <li key={m.n} className={`module-item${m.highlight ? " module-highlight" : ""}`}>
          <span className="module-number">{m.n}</span>
          <div>
            <h4>
              {m.title}
              {m.highlight ? <span className="badge">Core module</span> : null}
            </h4>
            <p>{m.desc}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
