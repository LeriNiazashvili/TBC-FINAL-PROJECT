import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { plansApi } from "../api/services";
import { useToast } from "../context/ToastContext";
import useApi from "../utils/useApi";
import { getErrorMessage } from "../utils/errors";
import { getProgress } from "../utils/plan";
import ChatBox from "../components/ChatBox";
import { Alert, FormField, ProgressBar, Spinner } from "../components/ui";

export default function PlanDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const toast = useToast();

  const { data, loading, error, reload } = useApi(() => plansApi.get(id), [id]);
  const [plan, setPlan] = useState(null);
  const [form, setForm] = useState(null);
  const [formErrors, setFormErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [newTasks, setNewTasks] = useState({}); // phaseId -> ტექსტი

  useEffect(() => {
    if (data?.plan) {
      setPlan(data.plan);
      const p = data.plan;
      setForm({ career: p.career, level: p.level, hoursPerWeek: p.hoursPerWeek, status: p.status, summary: p.summary, notes: p.notes });
    }
  }, [data]);

  if (loading) return <Spinner />;
  if (error) {
    return (
      <div className="space-y-4">
        <Alert onRetry={reload}>{error}</Alert>
        <Link to="/plans" className="btn-secondary">← გეგმებზე დაბრუნება</Link>
      </div>
    );
  }
  if (!plan || !form) return null;

  const { done, total, percent } = getProgress(plan);

  // UPDATE: დავალებების ცვლილება ჯერ ეკრანზე ჩანს, შეცდომის შემთხვევაში უკან ბრუნდება
  const savePhases = async (phases) => {
    const previous = plan;
    setPlan({ ...plan, phases });
    try {
      const res = await plansApi.update(id, { phases });
      setPlan(res.plan);
    } catch (err) {
      setPlan(previous);
      toast(getErrorMessage(err), "error");
    }
  };

  const toggleTask = (phaseId, taskId) =>
    savePhases(plan.phases.map((p) => (p._id === phaseId ? { ...p, tasks: p.tasks.map((t) => (t._id === taskId ? { ...t, done: !t.done } : t)) } : p)));

  const removeTask = (phaseId, taskId) =>
    savePhases(plan.phases.map((p) => (p._id === phaseId ? { ...p, tasks: p.tasks.filter((t) => t._id !== taskId) } : p)));

  const addTask = (e, phaseId) => {
    e.preventDefault();
    const text = (newTasks[phaseId] || "").trim();
    if (!text) return;
    setNewTasks({ ...newTasks, [phaseId]: "" });
    savePhases(plan.phases.map((p) => (p._id === phaseId ? { ...p, tasks: [...p.tasks, { text, done: false }] } : p)));
  };

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const saveDetails = async (e) => {
    e.preventDefault();
    const next = {};
    const hours = Number(form.hoursPerWeek);
    if (form.career.trim().length < 2) next.career = "პროფესიის დასახელება უნდა იყოს მინიმუმ 2 სიმბოლო";
    if (!Number.isInteger(hours) || hours < 1 || hours > 60) next.hoursPerWeek = "საათები უნდა იყოს 1-დან 60-მდე";
    setFormErrors(next);
    if (Object.keys(next).length > 0) return;

    setSaving(true);
    try {
      const res = await plansApi.update(id, { ...form, career: form.career.trim(), hoursPerWeek: hours });
      setPlan(res.plan);
      toast("ცვლილებები შეინახა");
    } catch (err) {
      toast(getErrorMessage(err), "error");
    } finally {
      setSaving(false);
    }
  };

  // DELETE
  const deletePlan = async () => {
    if (!window.confirm("დარწმუნებული ხარ, რომ გსურს ამ გეგმის წაშლა?")) return;
    try {
      await plansApi.remove(id);
      toast("გეგმა წაიშალა");
      navigate("/plans");
    } catch (err) {
      toast(getErrorMessage(err), "error");
    }
  };

  return (
    <div className="space-y-6">
      <Link to="/plans" className="text-sm font-medium text-brand-700 hover:underline">← ჩემი გეგმები</Link>

      <header className="card space-y-3">
        <h1 className="text-2xl sm:text-3xl">{plan.career}</h1>
        {plan.summary && <p className="text-slate-600">{plan.summary}</p>}
        <div>
          <div className="mb-1 flex justify-between text-sm text-slate-600">
            <span>პროგრესი</span>
            <span>{total ? `${done}/${total} დავალება (${percent}%)` : "დავალებები ჯერ არ არის"}</span>
          </div>
          <ProgressBar percent={percent} />
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4">
          {plan.phases.length === 0 && (
            <div className="card text-sm text-slate-600">ეტაპები ჯერ არ არის დამატებული. გეგმა შეიქმნა ხელით, ამიტომ შეგიძლია შენი შენიშვნები ჩაწერო.</div>
          )}

          {plan.phases.map((phase) => (
            <section key={phase._id} className="card">
              <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-lg">{phase.title}</h2>
                {phase.duration && <span className="text-xs font-semibold text-brand-700">{phase.duration}</span>}
              </div>

              <ul className="space-y-2">
                {phase.tasks.map((task) => (
                  <li key={task._id} className="flex items-start gap-3">
                    <input
                      id={`task-${task._id}`}
                      type="checkbox"
                      checked={task.done}
                      onChange={() => toggleTask(phase._id, task._id)}
                      className="mt-1 h-4 w-4 accent-brand-600"
                    />
                    <label htmlFor={`task-${task._id}`} className={`flex-1 text-sm ${task.done ? "text-slate-400 line-through" : "text-slate-800"}`}>
                      {task.text}
                    </label>
                    <button type="button" onClick={() => removeTask(phase._id, task._id)} className="text-slate-400 hover:text-red-600" aria-label={`წაშლა: ${task.text}`}>
                      ✕
                    </button>
                  </li>
                ))}
              </ul>

              <form onSubmit={(e) => addTask(e, phase._id)} className="mt-3 flex gap-2">
                <label htmlFor={`new-${phase._id}`} className="sr-only">ახალი დავალება</label>
                <input
                  id={`new-${phase._id}`}
                  className="input"
                  maxLength={300}
                  placeholder="დაამატე დავალება..."
                  value={newTasks[phase._id] || ""}
                  onChange={(e) => setNewTasks({ ...newTasks, [phase._id]: e.target.value })}
                />
                <button type="submit" className="btn-secondary shrink-0">დამატება</button>
              </form>
            </section>
          ))}

          <ChatBox topic={plan.career} />
        </div>

        <aside>
          <form onSubmit={saveDetails} className="card space-y-4" noValidate>
            <h2 className="text-lg">გეგმის პარამეტრები</h2>

            <FormField label="პროფესია" id="career" error={formErrors.career}>
              <input id="career" name="career" className="input" value={form.career} onChange={onChange} />
            </FormField>

            <div className="grid grid-cols-2 gap-3">
              <FormField label="დონე" id="level">
                <select id="level" name="level" className="input" value={form.level} onChange={onChange}>
                  <option value="beginner">დამწყები</option>
                  <option value="intermediate">საშუალო</option>
                </select>
              </FormField>
              <FormField label="საათი/კვირა" id="hoursPerWeek" error={formErrors.hoursPerWeek}>
                <input id="hoursPerWeek" name="hoursPerWeek" type="number" min="1" max="60" className="input" value={form.hoursPerWeek} onChange={onChange} />
              </FormField>
            </div>

            <FormField label="სტატუსი" id="status">
              <select id="status" name="status" className="input" value={form.status} onChange={onChange}>
                <option value="planned">დაგეგმილი</option>
                <option value="in-progress">მიმდინარე</option>
                <option value="completed">დასრულებული</option>
              </select>
            </FormField>

            <FormField label="აღწერა" id="summary">
              <textarea id="summary" name="summary" rows={3} maxLength={1000} className="input" value={form.summary} onChange={onChange} />
            </FormField>

            <FormField label="ჩემი შენიშვნები" id="notes">
              <textarea id="notes" name="notes" rows={4} maxLength={2000} className="input" value={form.notes} onChange={onChange} />
            </FormField>

            <button type="submit" className="btn-primary w-full" disabled={saving}>
              {saving ? "ინახება..." : "ცვლილებების შენახვა"}
            </button>
            <button type="button" onClick={deletePlan} className="btn-danger w-full">გეგმის წაშლა</button>
          </form>
        </aside>
      </div>
    </div>
  );
}
