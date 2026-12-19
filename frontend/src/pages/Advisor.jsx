import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { aiApi } from "../api/services";
import { getErrorMessage } from "../utils/errors";
import { Alert, FormField, PageHeader, Spinner } from "../components/ui";

const INTEREST_OPTIONS = [
  "პროგრამირება", "დიზაინი", "მონაცემები და ანალიზი", "თამაშები", "უსაფრთხოება",
  "ხელოვნური ინტელექტი", "მათემატიკა", "ადამიანებთან მუშაობა", "პრობლემების ამოხსნა", "შემოქმედებითობა",
];

export default function Advisor() {
  const navigate = useNavigate();
  const [interests, setInterests] = useState([]);
  const [skills, setSkills] = useState("");
  const [about, setAbout] = useState("");
  const [hoursPerWeek, setHoursPerWeek] = useState(5);

  const [fieldError, setFieldError] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  const toggle = (item) => {
    setInterests((prev) => (prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]));
    setFieldError("");
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (interests.length === 0) {
      setFieldError("აირჩიეთ მინიმუმ ერთი ინტერესი");
      return;
    }
    const hours = Number(hoursPerWeek);
    if (!Number.isInteger(hours) || hours < 1 || hours > 60) {
      setFieldError("საათები უნდა იყოს 1-დან 60-მდე");
      return;
    }

    setLoading(true);
    setResult(null);
    try {
      const res = await aiApi.recommend({
        interests,
        skills: skills.split(",").map((s) => s.trim()).filter(Boolean),
        about: about.trim(),
        hoursPerWeek: hours,
      });
      setResult(res);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader title="AI კარიერული მრჩეველი" subtitle="მიპასუხე რამდენიმე კითხვას და Gemini შეგირჩევს შესაფერის პროფესიებს." />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
        <form onSubmit={onSubmit} className="card space-y-5" noValidate>
          <fieldset>
            <legend className="label">რა გაინტერესებს? (აირჩიე რამდენიმე)</legend>
            <div className="flex flex-wrap gap-2">
              {INTEREST_OPTIONS.map((item) => {
                const active = interests.includes(item);
                return (
                  <button
                    key={item}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggle(item)}
                    className={`rounded-full border px-3 py-1.5 text-sm transition ${active ? "border-brand-600 bg-brand-600 text-white" : "border-brand-100 bg-white text-slate-700 hover:bg-brand-50"}`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
            {fieldError && <p className="mt-2 text-xs font-medium text-red-600" role="alert">{fieldError}</p>}
          </fieldset>

          <FormField label="რა გამოგდის კარგად?" id="skills" hint="გამოყავი მძიმით, მაგ.: ლოგიკა, ხატვა, გუნდური მუშაობა">
            <input id="skills" className="input" value={skills} maxLength={200} onChange={(e) => setSkills(e.target.value)} />
          </FormField>

          <FormField label="რამდენი საათი გაქვს კვირაში სასწავლად?" id="hours">
            <input id="hours" type="number" min="1" max="60" className="input" value={hoursPerWeek} onChange={(e) => setHoursPerWeek(e.target.value)} />
          </FormField>

          <FormField label="მოგვიყევი შენს შესახებ (არასავალდებულო)" id="about" hint={`${about.length}/600`}>
            <textarea id="about" rows={3} maxLength={600} className="input" value={about} onChange={(e) => setAbout(e.target.value)} />
          </FormField>

          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "Gemini აანალიზებს..." : "მირჩიე პროფესია"}
          </button>
        </form>

        <div className="space-y-4" aria-live="polite">
          {loading && <Spinner label="AI ამზადებს რეკომენდაციებს..." />}
          {error && <Alert>{error}</Alert>}

          {!loading && !error && !result && (
            <div className="card text-center text-sm text-slate-600">
              <p className="text-3xl" aria-hidden="true">🤖</p>
              <p className="mt-2">შედეგი აქ გამოჩნდება. რეკომენდაცია საინფორმაციოა, საბოლოო არჩევანი შენია.</p>
            </div>
          )}

          {result && (
            <>
              {result.recommendations.map((r, i) => (
                <article key={r.career + i} className="card space-y-3">
                  <h2 className="text-lg">{i + 1}. {r.career}</h2>
                  <p className="text-sm text-slate-700">{r.matchReason}</p>
                  {r.strengths.length > 0 && (
                    <ul className="flex flex-wrap gap-1.5">
                      {r.strengths.map((s) => (
                        <li key={s} className="rounded-md bg-brand-50 px-2 py-1 text-xs text-brand-700">{s}</li>
                      ))}
                    </ul>
                  )}
                  <p className="text-sm"><span className="font-semibold text-brand-900">პირველი ნაბიჯი:</span> {r.firstStep}</p>
                  <button type="button" className="btn-secondary" onClick={() => navigate(`/plans/new?career=${encodeURIComponent(r.career)}`)}>
                    სწავლის გეგმის შექმნა
                  </button>
                </article>
              ))}
              {result.advice && <Alert type="success">{result.advice}</Alert>}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
