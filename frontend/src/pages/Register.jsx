import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { getErrorMessage } from "../utils/errors";
import { Alert, FormField } from "../components/ui";

export default function Register() {
  const { user, register } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to="/plans" replace />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // კლიენტის მხარეს ვალიდაცია სერვერის წესებთან ერთნაირია
  const validate = () => {
    const next = {};
    if (form.name.trim().length < 2) next.name = "სახელი უნდა იყოს მინიმუმ 2 სიმბოლო";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "შეიყვანეთ სწორი ელფოსტა";
    if (form.password.length < 8) next.password = "პაროლი უნდა იყოს მინიმუმ 8 სიმბოლო";
    else if (!/[A-Za-z]/.test(form.password) || !/\d/.test(form.password)) next.password = "პაროლი უნდა შეიცავდეს ასოსაც და ციფრსაც";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      await register({ ...form, name: form.name.trim() });
      toast("რეგისტრაცია წარმატებით დასრულდა. კეთილი იყოს შენი მობრძანება!");
      navigate("/advisor", { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="card">
        <h1 className="mb-1 text-2xl">რეგისტრაცია</h1>
        <p className="mb-5 text-sm text-slate-600">შექმენი ანგარიში და შეინახე შენი სწავლის გეგმები.</p>

        {serverError && <div className="mb-4"><Alert>{serverError}</Alert></div>}

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <FormField label="სახელი" id="name" error={errors.name}>
            <input id="name" name="name" autoComplete="name" className="input" value={form.name} onChange={onChange} />
          </FormField>
          <FormField label="ელფოსტა" id="email" error={errors.email}>
            <input id="email" name="email" type="email" autoComplete="email" className="input" value={form.email} onChange={onChange} />
          </FormField>
          <FormField label="პაროლი" id="password" error={errors.password} hint="მინიმუმ 8 სიმბოლო, ასო და ციფრი">
            <input id="password" name="password" type="password" autoComplete="new-password" className="input" value={form.password} onChange={onChange} />
          </FormField>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "იქმნება ანგარიში..." : "რეგისტრაცია"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-600">
          უკვე გაქვს ანგარიში? <Link to="/login" className="font-semibold text-brand-700 hover:underline">შესვლა</Link>
        </p>
      </div>
    </div>
  );
}
