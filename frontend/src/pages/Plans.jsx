import { useState } from "react";
import { Link } from "react-router-dom";
import { plansApi } from "../api/services";
import { useToast } from "../context/ToastContext";
import useApi from "../utils/useApi";
import { getErrorMessage } from "../utils/errors";
import PlanCard from "../components/PlanCard";
import { Alert, EmptyState, PageHeader, Spinner } from "../components/ui";

const FILTERS = [
  { value: "", label: "ყველა" },
  { value: "planned", label: "დაგეგმილი" },
  { value: "in-progress", label: "მიმდინარე" },
  { value: "completed", label: "დასრულებული" },
];

export default function Plans() {
  const toast = useToast();
  const [status, setStatus] = useState("");
  const [deletingId, setDeletingId] = useState(null);
  const { data, loading, error, reload } = useApi(() => plansApi.list({ status: status || undefined }), [status]);

  const handleDelete = async (plan) => {
    if (!window.confirm(`დარწმუნებული ხარ, რომ გსურს გეგმის „${plan.career}“ წაშლა?`)) return;
    setDeletingId(plan._id);
    try {
      await plansApi.remove(plan._id);
      toast("გეგმა წაიშალა");
      reload();
    } catch (err) {
      toast(getErrorMessage(err), "error");
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div>
      <PageHeader title="ჩემი გეგმები" subtitle="აქ ინახება შენი სწავლის გეგმები და პროგრესი.">
        <Link to="/plans/new" className="btn-primary">+ ახალი გეგმა</Link>
      </PageHeader>

      <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="სტატუსის ფილტრი">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={status === f.value}
            onClick={() => setStatus(f.value)}
            className={`rounded-full border px-3 py-1.5 text-sm ${status === f.value ? "border-brand-600 bg-brand-600 text-white" : "border-brand-100 bg-white text-slate-700 hover:bg-brand-50"}`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading && <Spinner />}
      {error && <Alert onRetry={reload}>{error}</Alert>}

      {!loading && !error && data?.plans.length === 0 && (
        <EmptyState
          title={status ? "ამ სტატუსით გეგმა არ გაქვს" : "ჯერ გეგმა არ გაქვს"}
          text="შექმენი პირველი სწავლის გეგმა ხელით ან AI-ის დახმარებით."
          action={<Link to="/plans/new" className="btn-primary">გეგმის შექმნა</Link>}
        />
      )}

      {!loading && !error && data?.plans.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.plans.map((p) => (
            <PlanCard key={p._id} plan={p} onDelete={handleDelete} deleting={deletingId === p._id} />
          ))}
        </div>
      )}
    </div>
  );
}
