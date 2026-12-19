import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { aiApi, plansApi } from "../api/services";
import { useToast } from "../context/ToastContext";
import { getErrorMessage } from "../utils/errors";
import { Alert, FormField, PageHeader } from "../components/ui";

export default function PlanNew() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const toast = useToast();

  const [form, setForm] = useState({
    career: params.get("career") || "",
    level: "beginner",
    hoursPerWeek: 5,
    useAI: true,
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  const validate = () => {
    const next = {};
    const career = form.career.trim();
    const hours = Number(form.hoursPerWeek);
    if (career.length < 2) next.career = "პროფესიის დასახელება უნდა იყოს მინიმუმ 2 სიმბოლო";
    else if (career.length > 100) next.career = "პროფესიის დასახელება ძალიან გრძელია";
    if (!Number.isInteger(hours) || hours < 1 || hours > 60) next.hoursPerWeek = "საათები უნდა იყოს 1-დან 60-მდე";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    const base = { career: form.career.trim(), level: form.level, hoursPerWeek: Number(form.hoursPerWeek) };
    setLoading(true);
    try {
      let body = base;
      if (form.useAI) {
        const generated = await aiApi.plan(base); // ბექი Gemini-ს უკავშირდება
        body = generated.plan;
      }
      const res = await plansApi.create(body);
      toast(form.useAI ? "AI გეგმა შეიქმნა და შეინახა" : "გეგმა შეიქმნა");
      navigate(`/plans/${res.plan._id}`);
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl">
      <Link to="/plans" className="text-sm font-medium text-brand-700 hover:underline">← ჩემი გეგმები</Link>
      <div className="mt-3">
        <PageHeader title="ახალი სწავლის გეგმა" />
      </div>

      <form onSubmit={onSubmit} className="card space-y-4" noValidate>
        {serverError && <Alert>{serverError}</Alert>}

        <FormField label="პროფესია" id="career" error={errors.career}>
          <input id="career" name="career" className="input" placeholder="მაგ.: Front-End დეველოპერი" value={form.career} onChange={onChange} />
        </FormField>

        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label="შენი დონე" id="level">
            <select id="level" name="level" className="input" value={form.level} onChange={onChange}>
              <option value="beginner">დამწყები</option>
              <option value="intermediate">საშუალო</option>
            </select>
          </FormField>
          <FormField label="საათი კვირაში" id="hoursPerWeek" error={errors.hoursPerWeek}>
            <input id="hoursPerWeek" name="hoursPerWeek" type="number" min="1" max="60" className="input" value={form.hoursPerWeek} onChange={onChange} />
          </FormField>
        </div>

        <label className="flex items-start gap-3 rounded-xl bg-brand-50 p-3 text-sm">
          <input type="checkbox" name="useAI" checked={form.useAI} onChange={onChange} className="mt-1 h-4 w-4 accent-brand-600" />
          <span>
            <span className="font-semibold text-brand-900">გეგმა შეადგინოს AI-მ</span>
            <br />
            <span className="text-slate-600">Gemini შექმნის 3 ეტაპს დავალებებით. შემდეგ შეგიძლია ყველაფერი შეცვალო.</span>
          </span>
        </label>

        <button type="submit" className="btn-primary w-full" disabled={loading}>
          {loading ? (form.useAI ? "AI ამზადებს გეგმას..." : "იქმნება...") : "გეგმის შექმნა"}
        </button>
      </form>
    </div>
  );
}
