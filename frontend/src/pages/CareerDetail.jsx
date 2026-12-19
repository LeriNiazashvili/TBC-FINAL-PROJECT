import { Link, useNavigate, useParams } from "react-router-dom";
import { careersApi } from "../api/services";
import useApi from "../utils/useApi";
import { Alert, Spinner } from "../components/ui";

function Block({ title, items }) {
  return (
    <section className="card">
      <h2 className="mb-3 text-lg">{title}</h2>
      <ul className="list-disc space-y-1.5 pl-5 text-sm text-slate-700">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </section>
  );
}

export default function CareerDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { data, loading, error, reload } = useApi(() => careersApi.get(slug), [slug]);

  if (loading) return <Spinner />;
  if (error) {
    return (
      <div className="space-y-4">
        <Alert onRetry={reload}>{error}</Alert>
        <Link to="/careers" className="btn-secondary">← კატალოგზე დაბრუნება</Link>
      </div>
    );
  }

  const career = data.career;
  return (
    <div className="space-y-6">
      <Link to="/careers" className="text-sm font-medium text-brand-700 hover:underline">← კატალოგი</Link>

      <header>
        <span className="rounded-full bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">{career.category}</span>
        <h1 className="mt-3 text-3xl">{career.title}</h1>
        <p className="mt-2 max-w-2xl text-slate-600">{career.summary}</p>
      </header>

      <div className="grid gap-4 md:grid-cols-3">
        <Block title="საჭირო უნარები" items={career.skills} />
        <Block title="ინსტრუმენტები" items={career.tools} />
        <Block title="პირველი ნაბიჯები" items={career.firstSteps} />
      </div>

      <div className="card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-700">გინდა ამ პროფესიისთვის პერსონალური სწავლის გეგმა? AI შეადგენს მას შენი დონისა და თავისუფალი დროის მიხედვით.</p>
        <button type="button" className="btn-primary shrink-0" onClick={() => navigate(`/plans/new?career=${encodeURIComponent(career.title)}`)}>
          შევქმნათ გეგმა
        </button>
      </div>
    </div>
  );
}
