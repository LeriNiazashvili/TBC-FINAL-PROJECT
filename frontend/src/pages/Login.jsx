import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/errors";
import { Alert, FormField } from "../components/ui";

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/plans";

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={redirectTo} replace />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const next = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = "შეიყვანეთ სწორი ელფოსტა";
    if (!form.password) next.password = "პაროლი აუცილებელია";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setServerError("");
    if (!validate()) return;

    setLoading(true);
    try {
      await login(form);
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-md">
      <div className="card">
        <h1 className="mb-1 text-2xl">შესვლა</h1>
        <p className="mb-5 text-sm text-slate-600">გააგრძელე შენი გეგმებით.</p>

        {location.state?.from && <div className="mb-4"><Alert type="success">ამ გვერდის სანახავად ჯერ უნდა შეხვიდეთ სისტემაში.</Alert></div>}
        {serverError && <div className="mb-4"><Alert>{serverError}</Alert></div>}

        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <FormField label="ელფოსტა" id="email" error={errors.email}>
            <input id="email" name="email" type="email" autoComplete="email" className="input" value={form.email} onChange={onChange} />
          </FormField>
          <FormField label="პაროლი" id="password" error={errors.password}>
            <input id="password" name="password" type="password" autoComplete="current-password" className="input" value={form.password} onChange={onChange} />
          </FormField>
          <button type="submit" className="btn-primary w-full" disabled={loading}>
            {loading ? "მიმდინარეობს შესვლა..." : "შესვლა"}
          </button>
        </form>

        <p className="mt-4 text-center text-sm text-slate-600">
          ანგარიში არ გაქვს? <Link to="/register" className="font-semibold text-brand-700 hover:underline">რეგისტრაცია</Link>
        </p>
      </div>
    </div>
  );
}
