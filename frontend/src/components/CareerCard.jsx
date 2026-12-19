import { Link } from "react-router-dom";

export default function CareerCard({ career }) {
  return (
    <article className="card flex flex-col gap-3 transition hover:shadow-md">
      <span className="w-fit rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">{career.category}</span>
      <h3 className="text-lg">{career.title}</h3>
      <p className="text-sm text-slate-600">{career.summary}</p>
      <ul className="flex flex-wrap gap-1.5" aria-label="ძირითადი უნარები">
        {career.skills.slice(0, 3).map((s) => (
          <li key={s} className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-700">{s}</li>
        ))}
      </ul>
      <Link to={`/careers/${career.slug}`} className="btn-secondary mt-auto">დეტალურად</Link>
    </article>
  );
}
