import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const STEPS = [
  { icon: "📝", title: "მიპასუხე კითხვებს", text: "მიუთითე შენი ინტერესები, უნარები და რამდენი დრო გაქვს სასწავლად." },
  { icon: "🤖", title: "მიიღე AI რეკომენდაცია", text: "Gemini შეარჩევს 3 შესაფერის პროფესიას და აგიხსნის, რატომ ერგება თითოეული." },
  { icon: "🗺️", title: "დაიწყე სწავლა გეგმით", text: "AI შეადგენს სწავლის გეგმას, შენ კი დავალებებს აღნიშნავ და პროგრესს ადევნებ თვალს." },
];

export default function Home() {
  const { user } = useAuth();

  return (
    <div className="space-y-14">
      <section className="rounded-3xl bg-brand-900 px-6 py-12 text-white sm:px-12 sm:py-16">
        <p className="mb-3 text-sm font-semibold text-accent-500">ციფრული პროფესიები და მომავლის ტექნოლოგიები</p>
        <h1 className="max-w-2xl text-3xl !text-white sm:text-5xl">იპოვე პროფესია, რომელიც შენ გიხდება</h1>
        <p className="mt-4 max-w-xl text-brand-100">
          „მომავლის პროფესიების გზამკვლევი“ ქართულ ენაზე გეხმარება გაიგო, რა ციფრული პროფესიები არსებობს, რომელი ერგება შენს ინტერესებს და როგორ დაიწყო.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link to="/advisor" className="btn bg-accent-500 text-white hover:bg-accent-600">სცადე AI მრჩეველი</Link>
          <Link to="/careers" className="btn border border-white/30 text-white hover:bg-white/10">პროფესიების კატალოგი</Link>
        </div>
      </section>

      <section aria-labelledby="how">
        <h2 id="how" className="mb-6 text-2xl">როგორ მუშაობს</h2>
        <ol className="grid gap-4 sm:grid-cols-3">
          {STEPS.map((s, i) => (
            <li key={s.title} className="card">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 text-2xl" aria-hidden="true">{s.icon}</div>
              <h3 className="mb-1 text-lg">{i + 1}. {s.title}</h3>
              <p className="text-sm text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {!user && (
        <section className="card flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl">მზად ხარ დასაწყებად?</h2>
            <p className="text-sm text-slate-600">დარეგისტრირდი უფასოდ, რომ შეინახო გეგმები და პროგრესი.</p>
          </div>
          <Link to="/register" className="btn-primary">რეგისტრაცია</Link>
        </section>
      )}
    </div>
  );
}
